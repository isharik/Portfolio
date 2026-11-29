import { useRef, useState } from 'react'
import CassettePlayer from './CassettePlayer'
import { SpotifyMark } from './FactsMediaPreview'
import './music-cassette.css'

const previewLength = 11

export default function MusicCassetteExperience({ samples }) {
  const audioRef = useRef(null)
  const [selected, setSelected] = useState(null)
  const [deckVersion, setDeckVersion] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(.75)
  const [status, setStatus] = useState('Choose a track to begin')

  function choose(sample) {
    const audio = audioRef.current
    if (!audio) return
    audio.pause()
    audio.src = sample.previewUrl || `https://p.scdn.co/mp3-preview/${sample.previewId}`
    audio.volume = volume
    audio.currentTime = 0
    setSelected(sample)
    setDeckVersion(value => value + 1)
    setPlaying(true)
    setStatus(`Loading ${sample.track}…`)
    audio.play().catch(error => {
      if (error.name !== 'AbortError') {
        setPlaying(false)
        setDeckVersion(value => value + 1)
        setStatus('Preview unavailable here — open the full track on Spotify')
      }
    })
  }

  function stop(message) {
    audioRef.current?.pause()
    if (message === 'Preview complete' && audioRef.current) audioRef.current.currentTime = 0
    setPlaying(false)
    setDeckVersion(value => value + 1)
    if (message) setStatus(message)
  }

  function handleTransport(next) {
    if (next) {
      if (!selected) { choose(samples[0]); return }
      audioRef.current?.play().catch(() => setStatus('Preview unavailable here — open the full track on Spotify'))
      setStatus('Playing preview')
    } else {
      audioRef.current?.pause()
      setStatus('Paused')
    }
    setPlaying(next)
  }

  function seekPreview(offset) {
    const audio = audioRef.current
    if (!audio || !selected) return
    audio.currentTime = Math.max(0, Math.min(previewLength - .25, audio.currentTime + offset))
    setStatus(offset > 0 ? 'Skipped forward' : 'Rewound preview')
  }

  return <div className="cassette-experience">
    <div className="cassette-stage">
      <div className="cassette-machine">
        <CassettePlayer key={deckVersion} size={500} brandName="SPOTSICK" cassetteText={selected ? selected.label : 'a few songs on rotation'} trackTitle={selected?.track} autoPlay={playing} clickSound={false} onPlayingChange={handleTransport} onSeek={seekPreview} />
      </div>
    </div>
    <div className="cassette-now-playing" data-playing={playing} aria-live="polite">
      <span className="cassette-led" data-playing={playing} />
      <div><small>{playing ? 'NOW PLAYING · 11 SECOND PREVIEW' : 'THE LISTENING ROOM'}</small><strong>{selected ? selected.track : 'Pick a record below'}</strong><span>{selected ? selected.label : 'Select any song to load the cassette.'}</span></div>
      <label className="cassette-volume" aria-label="Preview volume">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Z"/><path d="M17 9a5 5 0 0 1 0 6"/></svg>
        <input type="range" aria-label="Preview volume" min="0" max="1" step=".01" value={volume} onChange={event => { const next = Number(event.target.value); setVolume(next); if (audioRef.current) audioRef.current.volume = next }} />
      </label>
      {selected && <a href={selected.href} target="_blank" rel="noreferrer"><SpotifyMark size={17} /> Full track <span aria-hidden="true">↗</span></a>}
    </div>
    <p className="cassette-status" role="status">{status}</p>
    <div className="cassette-stream" aria-label="Choose a track from the moving collection">
      <div className="cassette-stream-track">
        {[...samples, ...samples].map((sample, index) => <button key={`${sample.label}-${index}`} type="button" className={`cassette-track${selected?.track === sample.track ? ' is-selected' : ''}`} tabIndex={index >= samples.length ? -1 : 0} aria-hidden={index >= samples.length ? 'true' : undefined} onPointerDown={event => { if (event.button === 0) choose(sample) }} onClick={event => { event.stopPropagation(); if (event.detail === 0) choose(sample) }} aria-label={`Play ${sample.track} by ${sample.label}`}>
          <span className="cassette-track-disc"><img src={sample.image} alt="" loading="lazy" decoding="async" /></span>
          <strong>{sample.track}</strong><small>{sample.label}</small>
        </button>)}
      </div>
    </div>
    <audio ref={audioRef} preload="none" onPlaying={() => { setPlaying(true); setStatus('Playing preview') }} onWaiting={() => setStatus('Loading preview…')} onPause={() => setPlaying(false)} onTimeUpdate={event => {
      if (event.currentTarget.currentTime >= previewLength) stop('Preview complete')
    }} onEnded={() => stop('Preview complete')} onError={() => stop('Preview unavailable here — open the full track on Spotify')} />
  </div>
}
