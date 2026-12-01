import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import './photography-preview.css'

function Direction({ back = false }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={back?'M19 12H5m6-6-6 6 6 6':'M5 12h14m-6-6 6 6-6 6'}/></svg>
}

export default function PhotographyPreview({ sample, onClose }) {
  const dialog = useRef(null)
  const stage = useRef(null)
  const touch = useRef(null)
  const wheel = useRef({ amount:0, at:0 })
  const photos = sample.photos
  const [index, setIndex] = useState(Math.min(sample.initialPhoto || 0, photos.length - 1))
  const [instant, setInstant] = useState(false)
  const select = (next, keyboard = false) => {
    setInstant(keyboard)
    setIndex(Math.max(0, Math.min(photos.length - 1, next)))
  }
  const indexRef = useRef(index)
  indexRef.current = index
  useLayoutEffect(() => { dialog.current.showModal() }, [])
  useEffect(() => { photos.forEach(src => { const image = new Image(); image.src = src; image.decode().catch(()=>{}) }) }, [photos])
  useEffect(() => {
    const node = stage.current
    const browse = event => {
      if(event.ctrlKey)return
      event.preventDefault()
      const now=performance.now(), state=wheel.current
      if(now-state.at<340)return
      if(now-state.at>650)state.amount=0
      state.amount+=Math.abs(event.deltaY)>Math.abs(event.deltaX)?event.deltaY:event.deltaX
      if(Math.abs(state.amount)<35)return
      select(indexRef.current+Math.sign(state.amount))
      state.amount=0;state.at=now
    }
    node.addEventListener('wheel',browse,{passive:false})
    return ()=>node.removeEventListener('wheel',browse)
  },[photos.length])

  return <dialog ref={dialog} className="photography-viewer" aria-labelledby="photography-viewer-title" onClose={onClose}
    onClick={event=>{event.stopPropagation();if(event.target===event.currentTarget)dialog.current.close()}}
    onKeyDown={event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();select(index+(event.key==='ArrowLeft'?-1:1),true)}}}>
    <div className="pv-layout">
      <header className="pv-header"><span>Photography <i aria-hidden="true">/</i> Full frame</span><button type="button" className="pv-close" aria-label="Close preview" onClick={()=>dialog.current.close()}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg></button></header>
      <aside className="pv-sidebar"><div><span className="pv-eyebrow">A visual story</span><h3 id="photography-viewer-title">{sample.label}</h3><p>{sample.category || 'Through my lens'}</p></div><nav className="pv-frames" aria-label="Choose a photo">{photos.map((src,i)=><button key={src} type="button" aria-label={`View frame ${i+1}`} aria-pressed={i===index} onClick={()=>select(i)}><img src={src} alt=""/><span>{String(i+1).padStart(2,'0')}</span></button>)}</nav><span className="pv-byline">@purelyvisual_</span></aside>
      <div ref={stage} className="pv-stage" role="region" aria-label="Photo viewer; scroll or use arrow keys to change frames" onTouchStart={event=>{touch.current=event.touches[0].clientX}} onTouchEnd={event=>{if(touch.current===null)return;const distance=touch.current-event.changedTouches[0].clientX;touch.current=null;if(Math.abs(distance)>45)select(index+Math.sign(distance))}}><div className="pv-registration" aria-hidden="true"><i/><i/><i/><i/></div><img key={photos[index]} className={instant?'is-instant':''} src={photos[index]} alt={`${sample.label}, frame ${index+1} of ${photos.length}`} draggable="false"/><div className="pv-frame-rail" aria-hidden="true">{photos.map((_,i)=><i key={i} className={i===index?'is-current':''}/>)}</div></div>
      <footer className="pv-footer"><div className="pv-navigation" role="group" aria-label="Browse photos"><button type="button" disabled={index===0} aria-label="Previous photo" onClick={()=>select(index-1)}><Direction back/></button><span role="status"><b>{String(index+1).padStart(2,'0')}</b><i aria-hidden="true">/</i>{String(photos.length).padStart(2,'0')}</span><button type="button" disabled={index===photos.length-1} aria-label="Next photo" onClick={()=>select(index+1)}><Direction/></button></div><a href={sample.href} target="_blank" rel="noreferrer">View on Instagram <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m7 17 10-10M7 7h10v10"/></svg></a></footer>
    </div>
  </dialog>
}
