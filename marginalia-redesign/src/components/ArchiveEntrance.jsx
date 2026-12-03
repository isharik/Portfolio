import { useEffect, useRef, useState } from 'react'
import LoaderGlitchText from './ui/loader-glitch-text'
import './archive-entrance.css'

export const ARCHIVE_ENTRANCE_DURATION = 3000
const ARCHIVE_REVEAL_DURATION = 1500

const archiveSymbols = [
  <><path d="M7 7h10c2 0 3 2 3.5 5l.5 3c.5 3-2 4-4 1l-1-1H8l-1 1c-2 3-4.5 2-4-1l.5-3C4 9 5 7 7 7Z"/><path d="M7 10v4m-2-2h4m6-1h.01m3 2h.01"/></>,
  <><path d="m12 2 9 10-9 10L3 12 12 2Zm0 0v20M3 12h18"/><circle cx="12" cy="12" r="2"/></>,
  <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4m-4 6h4m10-6h4m-4 6h4m-11-5 5 3-5 3v-6Z"/></>,
  <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 6a6 6 0 0 1 6 6M6 12a6 6 0 0 0 6 6"/></>,
  <><path d="M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></>,
]

function ArchiveDetails({ activeIndex }) {
  return <div className="archive-details" aria-hidden="true">
    {['left','right'].map(side=><svg key={side} className={`archive-side-mark is-${side}`} viewBox="0 0 16 112" fill="none" stroke="currentColor" strokeWidth=".9">
      <path d="M8 1v7M4.5 4.5h7M8 17v22m0 34v22m0 9v7m-3.5-3.5h7"/>
      <path d={side==='left'?'M3 50h10v12H3zM5 53h6m-6 3h6m-6 3h4':'m8 48 6 8-6 8-6-8 6-8Zm-6 8h12M8 48v16'}/>
      <circle cx="8" cy="44" r=".8" fill="currentColor" stroke="none"/><circle cx="8" cy="69" r=".8" fill="currentColor" stroke="none"/>
    </svg>)}
    <svg className="archive-orbit" viewBox="0 0 80 56" fill="none" stroke="currentColor" strokeWidth=".8">
      <ellipse cx="40" cy="28" rx="28" ry="10" transform="rotate(-28 40 28)"/>
      <ellipse cx="40" cy="28" rx="28" ry="10" transform="rotate(28 40 28)"/>
      <path d="M40 7v8m0 26v8M9 28h8m46 0h8"/>
      <path className="archive-orbit-core" d="m40 21 7 7-7 7-7-7 7-7Z"/>
      <circle className="archive-orbit-dot" cx="64" cy="16" r="2"/>
    </svg>
    <div className="archive-baseline">
      <span className="archive-registration"><i/><i/><i/></span>
      <span className="archive-rule"/>
      <span className="archive-symbols">{archiveSymbols.map((symbol,index)=><span key={index} data-active={index===activeIndex}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">{symbol}</svg></span>)}</span>
      <span className="archive-rule"/>
      <svg className="archive-contact-mark" viewBox="0 0 42 24" fill="none" stroke="currentColor" strokeWidth=".8"><path d="M1 5V1h4m32 0h4v4M1 19v4h4m32 0h4v-4"/><rect x="7" y="6" width="8" height="12" rx="1"/><rect x="17" y="6" width="8" height="12" rx="1"/><rect x="27" y="6" width="8" height="12" rx="1"/></svg>
    </div>
  </div>
}

export default function ArchiveEntrance({ children, sectionRef, activeIndex = 0 }) {
  const [started, setStarted] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const [settled, setSettled] = useState(false)
  const played = useRef(false)

  useEffect(()=>{
    const section=sectionRef.current
    const begin=()=>{
      if(played.current)return
      played.current=true
      setStarted(true)
    }
    if(!('IntersectionObserver' in window)){begin();return}
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting&&entry.intersectionRatio>=.35){begin();observer.disconnect()}
    },{threshold:.35})
    observer.observe(section)
    return()=>observer.disconnect()
  },[sectionRef])
  useEffect(()=>{
    if(!started)return
    const timer=window.setTimeout(()=>setRevealed(true),ARCHIVE_ENTRANCE_DURATION)
    return()=>window.clearTimeout(timer)
  },[started])
  useEffect(()=>{
    if(!revealed)return
    const timer=window.setTimeout(()=>setSettled(true),ARCHIVE_REVEAL_DURATION)
    return()=>window.clearTimeout(timer)
  },[revealed])

  return <div className="archive-scene" data-archive-state={settled?'ready':revealed?'revealing':started?'loading':'waiting'}>
    <div className="archive-content" data-visible={revealed} inert={!revealed} aria-hidden={!revealed} aria-busy={!revealed}>{children}<ArchiveDetails activeIndex={activeIndex}/></div>
    {started&&!settled&&<div className="archive-loader-layer" data-leaving={revealed}><LoaderGlitchText text="Loading your archive" intensity="medium" active={!revealed}/></div>}
  </div>
}
