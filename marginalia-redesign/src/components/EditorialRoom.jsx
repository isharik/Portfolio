import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import './editorial-room.css'

function Arrow({ back = false }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={back ? 'M19 12H5m6-6-6 6 6 6' : 'M5 12h14m-6-6 6 6-6 6'} /></svg>
}

function Mark({ photo = false }) {
  return <svg viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">{photo ? <><rect x="3" y="5" width="20" height="17" rx="3" /><circle cx="13" cy="13.5" r="4" /><path d="m8 5 2-3h6l2 3" /></> : <><path d="m13 2 10 11-10 11L3 13 13 2v22M3 13h20" />{[[13,2],[23,13],[13,24],[3,13]].map(([cx,cy])=><circle key={cx+'-'+cy} cx={cx} cy={cy} r="2" fill="currentColor" stroke="none" />)}</>}</svg>
}

function AccountMark({ photo }) {
  return photo ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.6" cy="6.5" r=".9" fill="currentColor" stroke="none" /></svg> : <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.9 1.2h3.7l-8.1 9.2L24 22.8h-7.4l-5.8-7.6-6.6 7.6H.5l8.6-9.8L0 1.2h7.6l5.2 6.9 6.1-6.9Zm-1.3 19.5h2L6.5 3.2h-2l13.1 17.5Z" /></svg>
}

const webCopy = {
  '2128402129224101956': { short:'Staking, explained', category:'Pharos / staking mechanics', title:'Pharos Staking Explained', artwork:'/images/web3-feature-staking.jpg', description:'A closer look at PROS delegation, the source of staking rewards, and validator commission.' },
  '2079838304409911448': { short:'Beyond the hype', category:'Pharos / ecosystem perspective', title:'Pharos, beyond the hype.', artwork:'/images/web3-feature-beyond-hype.webp', description:'A closer look at the ideas, people, and practical work that make an ecosystem matter.' },
  '2105933520300560461': { short:'An asset that evolves', category:'On-chain products and real use', title:'An asset that keeps evolving.', artwork:'/images/web3-feature-apt.webp', description:'Exploring APT on Pharos: from a yield vault to an evolving on-chain asset, with the mechanics made easier to follow.' },
  '2073390275557474504': { short:'Why I built Pulse OS', category:'A builder’s story', title:'From an idea to Pulse OS.', artwork:'/images/web3-feature-pulse-os.webp', description:'The thinking behind an operating system for modern work, and why I wanted to build it.' },
}
const photoCopy = [
  { category:'Sky / light / small details', description:'A little distance from the everyday. A visual story about looking up and noticing what is already there.' },
  { category:'Wandering / unexpected frames', description:'The unplanned turns tend to leave the best frames. A collection from the quieter side of a side quest.' },
  { category:'Everyday scenes / a closer look', description:'A window, a passing sky, a familiar street. Little moments that start to feel like scenes from a film when you give them a second look.' },
]

export default function EditorialRoom({ mode, samples, articles = [], onPreview }) {
  const photo = mode === 'instagram'
  const reduced = useReducedMotion()
  const root = useRef(null)
  const wheel = useRef({ amount:0, at:0 })
  const touch = useRef(null)
  const request = useRef(0)
  const decoded = useRef(new Map())
  const [selected, setSelected] = useState(0)
  const [direction, setDirection] = useState(1)
  const [instant, setInstant] = useState(false)
  const items = useMemo(() => photo ? samples.map((sample,index)=>({ ...sample, ...photoCopy[index], short:sample.label, title:sample.label, images:sample.photos?.slice(0,3) || [sample.image] })) : articles.map(article=>{
    const copy=webCopy[article.href.split('/').pop()] || { short:article.title, title:article.title, artwork:article.image }
    return { ...article, ...copy, images:[copy.artwork] }
  }), [photo,samples,articles])
  const item = items[selected]
  const decode = src => {
    if (!decoded.current.has(src)) {
      const image = new Image()
      image.decoding = 'async'
      decoded.current.set(src,new Promise(resolve => { image.onload=()=>image.decode().catch(()=>{}).then(resolve); image.onerror=resolve; image.src=src }))
    }
    return decoded.current.get(src)
  }
  const choose = async (index, keyboard = false) => {
    const next = (index + items.length) % items.length
    if (next === selected) return
    const id = ++request.current
    await Promise.all(items[next].images.map(decode))
    if (id !== request.current) return
    setInstant(keyboard)
    setDirection(next > selected ? 1 : -1)
    setSelected(next)
  }
  const chooseRef = useRef(choose)
  chooseRef.current = choose

  useEffect(() => {
    items.flatMap(entry=>entry.images).forEach(decode)
    return () => { request.current++ }
  },[items])

  useEffect(() => {
    const node = root.current.querySelector('.er-feature-stage')
    const onWheel = event => {
      if (event.ctrlKey) return
      // Let a phone or a tall pop-up scroll naturally.
      if (window.innerWidth <= 650 && Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return
      event.preventDefault()
      const now = Date.now(), state = wheel.current
      if (now-state.at<400) return
      state.amount += event.deltaY || event.deltaX
      if (Math.abs(state.amount)<40) return
      chooseRef.current(selected+Math.sign(state.amount))
      state.amount=0; state.at=now
    }
    node.addEventListener('wheel',onWheel,{passive:false})
    return ()=>node.removeEventListener('wheel',onWheel)
  },[selected])

  useEffect(() => {
    const previous = document.activeElement
    const overflow = document.body.style.overflow
    document.body.style.overflow='hidden'
    const card = root.current.closest('.facts-modal-card')
    card.querySelector('.facts-modal-close')?.focus({preventScroll:true})
    const onKey = event => {
      if(event.key!=='Tab'||document.querySelector('.facts-preview-dialog[open], .photography-viewer[open]'))return
      const nodes=[...card.querySelectorAll('button,a[href]')].filter(node=>!node.disabled&&node.getClientRects().length)
      if(event.shiftKey&&document.activeElement===nodes[0]){event.preventDefault();nodes.at(-1)?.focus()}
      else if(!event.shiftKey&&document.activeElement===nodes.at(-1)){event.preventDefault();nodes[0]?.focus()}
    }
    card.addEventListener('keydown',onKey)
    return ()=>{ document.body.style.overflow=overflow; card.removeEventListener('keydown',onKey); previous?.focus({preventScroll:true}) }
  },[])

  const duration = reduced || instant ? 0 : .22
  return <div ref={root} className={`editorial-room ${photo?'er-photography':'er-web3'}`}>
    <div className="er-topline"><span>Beyond the CV</span>{photo?<span><Mark photo />Photography / Fieldwork</span>:<span className="er-web-signature"><i aria-hidden="true"/><b>Web3</b><span>Writing, building, connecting.</span></span>}</div>
    <div className="er-heading"><h3>{photo?'A slower way of seeing.':'Making the complex worth reading.'}</h3><p>{photo?'Small details, unexpected turns, and a few frames worth keeping.':'Notes, products, and conversations from the ecosystems I spend time in.'}</p></div>
    <div className="er-layout">
      <nav className="er-index" aria-label={photo?'Photography stories':'Web3 dispatches'}>
        <h4>{photo?'Three visual stories':'Dispatches'}</h4>
        <div className="er-index-list">{items.map((entry,index)=><button type="button" key={entry.title} style={{'--dispatch-index':index}} className={selected===index?'is-selected':''} aria-pressed={selected===index} onClick={()=>choose(index)} onKeyDown={event=>{
          if(event.key==='ArrowDown'||event.key==='ArrowUp'){event.preventDefault();const next=(index+(event.key==='ArrowDown'?1:-1)+items.length)%items.length;choose(next,true);event.currentTarget.parentElement.children[next]?.focus()}
        }}><span className="er-index-number">{String(index+1).padStart(2,'0')}</span><span><b>{entry.short}</b><small>{entry.category}</small></span></button>)}</div>
        <div className="er-index-foot"><span>{photo?'A different way to look closer.':'Select a story to take a closer look.'}</span><span aria-hidden="true">{items.map((_,index)=><i key={index} className={index===selected?'is-selected':''}/>)}</span></div>
      </nav>
      <div className="er-feature">
        <div className="er-feature-stage" tabIndex={0} role="region" aria-label={photo?'Featured photography; swipe or use arrow keys to browse':'Featured dispatch; scroll or use arrow keys to browse'} onKeyDown={event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();choose(selected+(event.key==='ArrowRight'?1:-1),true)}}} onTouchStart={event=>{touch.current=event.touches[0].clientX}} onTouchEnd={event=>{if(touch.current===null)return;const distance=touch.current-event.changedTouches[0].clientX;touch.current=null;if(Math.abs(distance)>45)choose(selected+Math.sign(distance))}}>
          <AnimatePresence initial={false} custom={direction}>
            <motion.div key={item.title} className={`er-scene ${photo?'er-photo-sheet':'er-artwork-fit'}`} custom={direction} initial={{opacity:0,x:reduced||instant?0:direction*9}} animate={{opacity:1,x:0}} exit={{opacity:0,x:reduced||instant?0:-direction*9}} transition={{duration,ease:[.22,1,.36,1]}}>
              {item.images.map((src,index)=>photo?<button type="button" key={src} aria-label={`Open ${item.title}, photo ${index+1}`} onClick={()=>onPreview({...item,initialPhoto:index})}><img src={src} alt={`${item.title}, frame ${index+1}`} draggable="false" /></button>:<a key={src} href={item.href} target="_blank" rel="noreferrer" aria-label={`Read ${item.title}`}><img src={src} alt={item.title} draggable="false" /></a>)}
            </motion.div>
          </AnimatePresence>
          <span className="er-scene-tag">{photo?'Visual story':'Field note'} {String(selected+1).padStart(2,'0')}</span>
          <div className="er-scene-controls" role="group" aria-label="Browse stories"><button type="button" aria-label="Previous story" onClick={()=>choose(selected-1)}><Arrow back /></button><span aria-live="polite"><b>{String(selected+1).padStart(2,'0')}</b><i aria-hidden="true">/</i>{String(items.length).padStart(2,'0')}</span><button type="button" aria-label="Next story" onClick={()=>choose(selected+1)}><Arrow /></button></div>
        </div>
        {photo?<div className="er-dispatch-summary er-photo-summary" aria-live="polite"><div><span className="er-dispatch-kicker">{item.category}</span><h4>{item.title}</h4><p>{item.description}</p></div><button type="button" className="er-story-action" onClick={()=>onPreview(item)}><span>View story</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m7 17 10-10M7 7h10v10"/></svg></button></div>:<div className="er-dispatch-summary" aria-live="polite"><div><span className="er-dispatch-kicker">{item.category}</span><h4>{item.title}</h4><p>{item.description}</p></div><a className="er-story-action" href={item.href} target="_blank" rel="noreferrer"><span>Read story</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m7 17 10-10M7 7h10v10"/></svg></a></div>}
      </div>
    </div>
    <footer className={`er-footer er-footer-refined ${photo?'has-frames':''}`}>
      <div className="er-footer-label"><span>{photo?'Inside this story':'More from the field'}</span><b>{photo?`${item.photos?.length || 1} frames to explore`:'Short notes. Open conversations.'}</b></div>
      <nav className="er-related" aria-label={photo?'Frames in the selected story':'More posts on X'}>{photo?(item.photos || item.images).map((src,index)=><button type="button" key={src} aria-label={`Open ${item.title}, frame ${index+1}`} onClick={()=>onPreview({...item,initialPhoto:index})}><img src={src} alt=""/><span>{String(index+1).padStart(2,'0')}</span></button>):samples.map((entry,index)=><a key={entry.label} href={entry.href} target="_blank" rel="noreferrer"><span className="er-related-number">{String(index+1).padStart(2,'0')}</span><span>{entry.label}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m7 17 10-10M7 7h10v10"/></svg></a>)}</nav>
      <a className="er-account" href={photo?'https://www.instagram.com/purelyvisual_/':'https://x.com/isharik99'} target="_blank" rel="noreferrer"><span className="er-account-mark"><AccountMark photo={photo}/></span><span><small>{photo?'More through my lens':'Follow the conversation'}</small><b>{photo?'@purelyvisual_':'@isharik99'}</b></span></a>
    </footer>
  </div>
}
