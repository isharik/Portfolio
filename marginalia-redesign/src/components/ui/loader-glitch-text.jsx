import { useEffect, useRef, useState } from 'react'
import './loader-glitch-text.css'

const GLITCH_CHARS = '!@#$%^&*<>{}[]|/\\~'
const INTENSITIES = {
  subtle: { scale:1, duration:'4s', interval:300, characters:1 },
  medium: { scale:1, duration:'2s', interval:150, characters:2 },
  heavy: { scale:1.5, duration:'1s', interval:80, characters:3 },
}

// Adapted to the portfolio's React/CSS setup from the supplied component.
export function LoaderGlitchText({ text='LOADING', intensity='medium', className='', active=true }) {
  const [displayText,setDisplayText] = useState(text)
  const [running,setRunning] = useState(false)
  const textRef = useRef(text)
  textRef.current = text
  const config = INTENSITIES[intensity] || INTENSITIES.medium

  useEffect(()=>setDisplayText(text),[text])
  useEffect(()=>{
    const query=window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame=0, restore=0, lastScramble=0, disposed=false
    const stop=()=>{
      window.cancelAnimationFrame(frame)
      window.clearTimeout(restore)
      frame=0; restore=0
    }
    const animate=timestamp=>{
      if(disposed)return
      if(timestamp-lastScramble>=config.interval){
        lastScramble=timestamp
        const chars=Array.from(textRef.current), indices=new Set()
        while(indices.size<Math.min(config.characters,chars.length))indices.add(Math.floor(Math.random()*chars.length))
        setDisplayText(chars.map((char,index)=>indices.has(index)&&char!==' '?GLITCH_CHARS[Math.floor(Math.random()*GLITCH_CHARS.length)]:char).join(''))
        window.clearTimeout(restore)
        restore=window.setTimeout(()=>setDisplayText(textRef.current),50+Math.random()*50)
      }
      frame=window.requestAnimationFrame(animate)
    }
    const sync=()=>{
      stop()
      const enabled=active&&!query.matches&&!document.hidden
      setRunning(enabled)
      setDisplayText(textRef.current)
      if(enabled){lastScramble=performance.now();frame=window.requestAnimationFrame(animate)}
    }
    sync()
    query.addEventListener('change',sync)
    document.addEventListener('visibilitychange',sync)
    return()=>{disposed=true;stop();query.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync)}
  },[active,config.interval,config.characters])

  return <output data-slot="loader-glitch-text" data-running={running} role="status" aria-live="polite" aria-atomic="true" aria-label={text}
    className={`loader-glitch-text ${className}`} style={{'--translate-scale':config.scale,'--glitch-duration':config.duration}}>
    <span className="loader-glitch-sr">{text}</span>
    <span className="loader-glitch-measure" aria-hidden="true">{text}</span>
    <span className="loader-glitch-base" aria-hidden="true">{displayText}</span>
    <span className="loader-glitch-layer is-red" aria-hidden="true">{displayText}</span>
    <span className="loader-glitch-layer is-cyan" aria-hidden="true">{displayText}</span>
    <span className="loader-glitch-scanlines" aria-hidden="true"/>
  </output>
}

export default LoaderGlitchText
