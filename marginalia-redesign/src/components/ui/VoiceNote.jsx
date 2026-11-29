import { useRef, useState } from 'react'
import './voice-waveform.css'

const glyphs = {
  play: <path d="m8 5 11 7-11 7z" />,
  pause: <path d="M9 6v12m6-12v12" />,
  back: <path d="M5 5v14m12-14-9 7 9 7z" />,
  forward: <path d="M19 5v14M7 5l9 7-9 7z" />,
  volume: <><path d="M4 9v6h4l5 4V5L8 9z" /><path d="M16 9a5 5 0 0 1 0 6m2-9a9 9 0 0 1 0 12" /></>,
  mute: <><path d="M4 9v6h4l5 4V5L8 9z" /><path d="m17 9 5 6m0-6-5 6" /></>,
  note: <><path d="M10 18V5l9-2v13" /><circle cx="7" cy="18" r="3" /><circle cx="16" cy="16" r="3" /></>,
}

function Icon({ name }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{glyphs[name]}</svg>
}

function formatTime(seconds) {
  return [Math.floor(seconds / 60), Math.floor(seconds % 60)].map(value => String(value).padStart(2, '0')).join(':')
}

const peaks = Array.from({ length: 84 }, (_, index) => {
  const wave = .32 + .25 * Math.sin(index * .55) + .18 * Math.sin(index * .17 + 1.4) + .12 * Math.cos(index * .31 + .6)
  return Math.max(.14, Math.min(1, Math.abs(wave) * (.76 + .24 * Math.sin(index / 83 * Math.PI))))
})

export default function VoiceNote() {
  const dialog = useRef(null)
  const audio = useRef(null)
  const waveform = useRef(null)
  const scrubbing = useRef(false)
  const [open, setOpen] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [duration, setDuration] = useState(40)
  const [time, setTime] = useState(0)
  const [rate, setRate] = useState(1)
  const [volume, setVolume] = useState(.75)
  const [lastVolume, setLastVolume] = useState(.75)
  const [error, setError] = useState('')

  const play = () => audio.current.play().catch(() => setError('Playback unavailable. Try the play button.'))
  const seek = seconds => {
    audio.current.currentTime = Math.max(0, Math.min(duration, seconds))
    setTime(audio.current.currentTime)
  }
  const seekFromPointer = clientX => {
    const bounds = waveform.current?.getBoundingClientRect()
    if (bounds?.width) seek((clientX - bounds.left) / bounds.width * duration)
  }
  const changeVolume = value => {
    const next = Math.min(1, Math.max(0, value))
    audio.current.volume = next
    setVolume(next)
    if (next > 0) setLastVolume(next)
  }
  const changeRate = () => {
    const next = rate === 1 ? 1.5 : rate === 1.5 ? 2 : 1
    audio.current.playbackRate = next
    setRate(next)
  }

  return <div className="header-voice-wrap">
    <button type="button" className={`hello-voice-card ${playing ? 'is-playing' : ''}`} aria-label="Play voice note" aria-haspopup="dialog" aria-expanded={open} onClick={() => {
      dialog.current.showModal(); setOpen(true); setError(''); play()
    }}>
      <span className="hello-voice-record" aria-hidden="true"><img src="/images/voice-vinyl.png" alt="" /></span>
      <span className="hello-voice-copy"><strong>Listen to Sharik</strong><small>00:40 · voice note</small></span>
      <span className="hello-voice-action" aria-hidden="true"><Icon name="play" /></span>
    </button>
    <dialog ref={dialog} className="voice-note-dialog" aria-labelledby="voice-note-title" onClick={event => {
      if (event.target === event.currentTarget) dialog.current.close()
    }} onClose={() => { audio.current.pause(); seek(0); setOpen(false) }}>
      <div className="voice-wave-player">
        <button className="voice-note-close" type="button" onClick={() => dialog.current.close()} aria-label="Close voice note">×</button>
        <header className="voice-wave-header">
          <div className="voice-wave-icon"><Icon name="note" /><span aria-hidden="true">▂▅</span></div>
          <div><h2 id="voice-note-title">A note from Sharik</h2><p>Sharik Hussain</p><small><i data-playing={playing} /> {playing ? 'Playing' : 'Paused'} · {rate}× speed</small></div>
        </header>
        <div ref={waveform} className="voice-waveform" role="slider" tabIndex={0} aria-label="Voice note playback position" aria-valuemin={0} aria-valuemax={Math.round(duration)} aria-valuenow={Math.round(time)} aria-valuetext={`${formatTime(time)} of ${formatTime(duration)}`}
          onPointerDown={event => { scrubbing.current = true; event.currentTarget.setPointerCapture(event.pointerId); seekFromPointer(event.clientX) }}
          onPointerMove={event => { if (scrubbing.current) seekFromPointer(event.clientX) }}
          onPointerUp={event => { scrubbing.current = false; if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId) }}
          onPointerCancel={() => { scrubbing.current = false }}
          onKeyDown={event => {
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); seek(time + (event.key === 'ArrowLeft' ? -5 : 5)) }
            if (event.key === 'Home' || event.key === 'End') { event.preventDefault(); seek(event.key === 'Home' ? 0 : duration) }
            if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); playing ? audio.current.pause() : play() }
          }}>
          {peaks.map((peak, index) => <span key={index} className={index / peaks.length <= time / duration ? 'is-heard' : ''} style={{ height: `${Math.round(10 + peak * 46)}px` }} />)}
          <i className="voice-wave-playhead" style={{ left: `${time / duration * 100}%` }} />
        </div>
        <div className="voice-wave-times"><span>{formatTime(time)}</span><span>{formatTime(duration)}</span></div>
        <div className="voice-wave-controls">
          <div className="voice-wave-transport">
            <button type="button" aria-label="Go back 10 seconds" onClick={() => seek(time - 10)}><Icon name="back" /></button>
            <button type="button" className="voice-note-play" aria-label={playing ? 'Pause' : 'Play'} onClick={() => playing ? audio.current.pause() : play()}><Icon name={playing ? 'pause' : 'play'} /></button>
            <button type="button" aria-label="Go forward 10 seconds" onClick={() => seek(time + 10)}><Icon name="forward" /></button>
            <button type="button" className="voice-wave-rate" aria-label={`Playback speed ${rate} times`} onClick={changeRate}>{rate}×</button>
          </div>
          <div className="voice-wave-volume"><button type="button" aria-label={volume ? 'Mute' : 'Unmute'} onClick={() => changeVolume(volume ? 0 : lastVolume)}><Icon name={volume ? 'volume' : 'mute'} /></button><input type="range" aria-label="Voice note volume" min="0" max="1" step=".01" value={volume} onChange={event => changeVolume(Number(event.target.value))} /></div>
        </div>
        {error && <p className="voice-wave-error" role="status">{error}</p>}
        <audio ref={audio} src="/recruiter-intro.wav" preload="metadata" onLoadedMetadata={event => { setDuration(event.currentTarget.duration); event.currentTarget.volume = volume }} onTimeUpdate={event => setTime(event.currentTarget.currentTime)} onPlay={() => { setPlaying(true); setError('') }} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} />
      </div>
    </dialog>
  </div>
}
