import { useEffect, useRef, useState } from 'react'
import { SpotifyMark } from './FactsMediaPreview'
import './music-cassette.css'

const previewLength = 11
const timeLabel = time => `0:${String(Math.floor(time)).padStart(2, '0')}`

function TransportIcon({ action }) {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={action === 'pause' ? 'M7 5h4v14H7zm6 0h4v14h-4z' : action === 'previous' ? 'M5 5h2v14H5zm13 0v14L8 12z' : action === 'next' ? 'M17 5h2v14h-2zM6 5l10 7-10 7z' : 'M8 5v14l11-7z'} /></svg>
}

export default function MusicCassetteExperience({ samples }) {
  const audioRef = useRef(null)
  const request = useRef(0)
  const [selected, setSelected] = useState(null)
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(.75)
  const [time, setTime] = useState(0)
  const [status, setStatus] = useState('Choose a track to begin')
  const artwork = selected || samples[0]
  const selectedIndex = selected ? samples.findIndex(sample => sample.track === selected.track) : -1

  useEffect(() => {
    const audio = audioRef.current
    samples.forEach(sample => { const image = new Image(); image.src = sample.image })
    return () => { request.current++; audio.pause() }
  }, [samples])

  function unavailable() {
    setPlaying(false)
    setStatus('Preview unavailable — open the full track on Spotify')
  }

  function choose(sample) {
    const audio = audioRef.current
    if (!audio) return
    const id = ++request.current
    audio.pause()
    audio.src = sample.previewUrl || `https://p.scdn.co/mp3-preview/${sample.previewId}`
    audio.volume = volume
    audio.currentTime = 0
    setSelected(sample)
    setTime(0)
    setPlaying(false)
    setStatus(`Loading ${sample.track}…`)
    audio.play().catch(error => { if (id === request.current && error.name !== 'AbortError') unavailable() })
  }

  function toggle() {
    const audio = audioRef.current
    if (!selected) { choose(samples[0]); return }
    if (playing) { audio.pause(); setStatus('Paused'); return }
    if (time >= previewLength) { audio.currentTime = 0; setTime(0) }
    setStatus('Loading preview…')
    audio.play().catch(unavailable)
  }

  function finish() {
    audioRef.current.pause()
    setPlaying(false)
    setTime(previewLength)
    setStatus('Preview complete')
  }

  function changeTrack(direction) {
    choose(samples[(Math.max(0, selectedIndex) + direction + samples.length) % samples.length])
  }

  return <div className="music-room">
    <div className="music-artwork-stage">
      <img key={`back-${artwork.image}`} className="music-artwork-atmosphere" src={artwork.image} alt="" aria-hidden="true" />
      <div className="music-artwork-content">
        <img key={artwork.image} className="music-selected-cover" src={artwork.image} alt={`${artwork.track} album artwork`} />
        <div className="music-artwork-caption"><span>{selected ? 'On the player' : 'First on the shelf'}</span><h4>{artwork.track}</h4><p>{artwork.label}</p></div>
      </div>
      <span className="music-artwork-index">{String(Math.max(0, selectedIndex) + 1).padStart(2, '0')} <i aria-hidden="true">/</i> {String(samples.length).padStart(2, '0')}</span>
    </div>
    <section className="music-library" aria-label="The listening room">
      <div className="music-library-heading"><span><i data-playing={playing} />The listening room</span><span role="status">{status}</span></div>
      <div className="music-player">
        <div className="music-current"><strong>{selected ? selected.track : 'Find your next repeat.'}</strong><span>{selected ? selected.label : 'Pick a track. Give it eleven seconds.'}</span></div>
        {selected && <a className="music-source" href={selected.href} target="_blank" rel="noreferrer"><SpotifyMark size={16} /> Full track <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m7 17 10-10M7 7h10v10" /></svg></a>}
        <div className="music-transport" role="group" aria-label="Playback controls"><button type="button" aria-label="Previous track" onClick={()=>changeTrack(-1)}><TransportIcon action="previous" /></button><button type="button" className="music-play" aria-label={playing?'Pause preview':'Play preview'} onClick={toggle}><TransportIcon action={playing?'pause':'play'} /></button><button type="button" aria-label="Next track" onClick={()=>changeTrack(1)}><TransportIcon action="next" /></button></div>
        <label className="music-seek"><span>{timeLabel(time)}</span><input type="range" aria-label="Preview position" min="0" max={previewLength} step=".1" value={time} disabled={!selected} style={{'--fill':`${time/previewLength*100}%`}} onChange={event=>{const next=Number(event.target.value);audioRef.current.currentTime=next;setTime(next);if(next>=previewLength)finish()}} /><span>{timeLabel(previewLength)}</span></label>
        <label className="music-volume"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Z"/><path d="M17 9a5 5 0 0 1 0 6"/></svg><input type="range" aria-label="Preview volume" min="0" max="1" step=".01" value={volume} style={{'--fill':`${volume*100}%`}} onChange={event=>{const next=Number(event.target.value);setVolume(next);audioRef.current.volume=next}} /></label>
      </div>
      <div className="music-collection-heading"><h4>On rotation</h4><span>{samples.length} tracks <i aria-hidden="true">·</i> 11-second previews</span></div>
      <div className="music-stream" aria-label="Choose a track from the moving collection"><div className="music-stream-track">{[...samples,...samples].map((sample,index)=><button key={`${sample.label}-${index}`} type="button" className={`music-track${selected?.track===sample.track?' is-selected':''}`} tabIndex={index>=samples.length?-1:0} aria-hidden={index>=samples.length?'true':undefined} onClick={()=>choose(sample)} aria-label={`Play ${sample.track} by ${sample.label}`}><span className="music-track-art"><img src={sample.image} alt="" decoding="async"/><span className="music-track-cue" aria-hidden="true"><TransportIcon action={selected?.track===sample.track&&playing?'pause':'play'}/></span></span><strong title={sample.track}>{sample.track}</strong><small title={sample.label}>{sample.label}</small></button>)}</div></div>
    </section>
    <audio ref={audioRef} preload="none" onPlaying={()=>{setPlaying(true);setStatus('Playing preview')}} onWaiting={()=>setStatus('Loading preview…')} onPause={()=>setPlaying(false)} onTimeUpdate={event=>{const next=event.currentTarget.currentTime;setTime(Math.min(previewLength,next));if(next>=previewLength)finish()}} onEnded={finish} onError={unavailable}/>
  </div>
}
