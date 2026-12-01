import { useEffect, useRef, useState } from 'react'
import { QuietSkin, WarmSkin, PlayfulSkin } from './loader-utils/loader-skins'
import './loader.css'

// Adapted from the supplied React reference and Susegad UI (MIT).
const defaults = { quiet:'Loading', warm:'Getting things ready', playful:'On its way' }

export default function Loader({ label = '', register = 'warm', children, className = '' }) {
  const host = useRef(null)
  const [visible, setVisible] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false)
  const [liveText, setLiveText] = useState('')
  const ownText = typeof children === 'string' ? children.trim() : ''
  const text = (label || ownText).trim() || defaults[register] || defaults.warm
  const currentText = useRef(text)
  const announced = useRef(false)
  currentText.current = text

  useEffect(() => {
    const timer = window.setTimeout(()=>{setLiveText(currentText.current);announced.current=true},120)
    return ()=>window.clearTimeout(timer)
  }, [])
  useEffect(()=>{if(announced.current)setLiveText(text)},[text])
  useEffect(()=>{
    const query=window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync=()=>setReducedMotion(query.matches)
    sync()
    query.addEventListener('change',sync)
    return()=>query.removeEventListener('change',sync)
  },[])
  useEffect(()=>{
    if(!('IntersectionObserver' in window))return
    let inView=true
    const sync=()=>setVisible(inView&&!document.hidden)
    const observer=new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;sync()})
    observer.observe(host.current)
    document.addEventListener('visibilitychange',sync)
    return()=>{observer.disconnect();document.removeEventListener('visibilitychange',sync)}
  },[])
  const Skin=register==='quiet'?QuietSkin:register==='playful'?PlayfulSkin:WarmSkin
  return <div ref={host} data-skin={register} className={`sg-loader ${className}`}>
    <Skin motion={reducedMotion?'still':'ambient'} visible={visible}/>
    <span className="sg-loader__text" aria-hidden="true">{text}</span>
    <span className="sg-loader__live" role="status">{liveText}</span>
  </div>
}
