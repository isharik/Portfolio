import { useEffect, useMemo, useRef, useState } from 'react'
import './movie-room.css'

function Arrow({ direction }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={direction==='back'?'M19 12H5m6-6-6 6 6 6':direction==='next'?'M5 12h14m-6-6 6 6-6 6':'m7 17 10-10M7 7h10v10'}/></svg>
}

function ScreenPane({ items, kind }) {
  const [index, setIndex] = useState(0)
  const [instant, setInstant] = useState(false)
  const root = useRef(null)
  const [compact, setCompact] = useState(()=>window.matchMedia('(max-width:650px)').matches)
  const pageSize = compact ? 14 : 16
  const page = Math.floor(index / pageSize)
  const visibleItems = Array.from({length:Math.min(items.length,pageSize)},(_,offset)=>{const position=(page*pageSize+offset)%items.length;return {entry:items[position],position}})
  useEffect(()=>{
    const query=window.matchMedia('(max-width:650px)')
    const sync=()=>setCompact(query.matches)
    query.addEventListener('change',sync)
    return()=>query.removeEventListener('change',sync)
  },[])
  const wheel = useRef({total:0,last:0})
  const focusRequest = useRef(null)
  useEffect(()=>{
    if(focusRequest.current===null)return
    root.current.querySelector(`[data-poster-index="${focusRequest.current}"]`)?.focus({preventScroll:true})
    focusRequest.current=null
  },[index,pageSize])
  const current = useRef(index)
  current.current = index
  const item = items[index]
  const select = (next, keyboard = false) => {
    setInstant(keyboard)
    setIndex((next + items.length) % items.length)
  }
  useEffect(()=>{
    const node=root.current
    const browse=event=>{
      if(event.ctrlKey)return
      event.preventDefault()
      const state=wheel.current, now=performance.now()
      if(now-state.last<320)return
      if(now-state.last>650)state.total=0
      state.total+=Math.abs(event.deltaY)>Math.abs(event.deltaX)?event.deltaY:event.deltaX
      if(Math.abs(state.total)<35)return
      select(current.current+Math.sign(state.total))
      state.total=0;state.last=now
    }
    node.addEventListener('wheel',browse,{passive:false})
    return()=>node.removeEventListener('wheel',browse)
  },[items.length])
  return <section ref={root} className="mr-pane" data-kind={kind} aria-label={kind==='Film'?'Films':'TV shows'} onKeyDown={event=>{
    if(event.key==='ArrowRight'||event.key==='ArrowLeft'){
      event.preventDefault()
      const next=(index+(event.key==='ArrowRight'?1:-1)+items.length)%items.length
      focusRequest.current=next
      select(next,true)
    }
  }}>
    <div className="mr-pane-heading"><h4>{kind==='Film'?'Films':'TV shows'}</h4><div role="group" aria-label={kind==='Film'?'Browse films':'Browse TV shows'}><button type="button" aria-label={kind==='Film'?'Previous film':'Previous TV show'} onClick={event=>select(index-1,event.detail===0)}><Arrow direction="back"/></button><button type="button" aria-label={kind==='Film'?'Next film':'Next TV show'} onClick={event=>select(index+1,event.detail===0)}><Arrow direction="next"/></button></div></div>
    <div className="mr-feature">
      <div className="mr-feature-art"><img key={item.image} className={instant?'is-instant':''} src={item.image} alt={`${item.title} poster`}/></div>
      <div className="mr-feature-copy" aria-live="polite"><span className="mr-kicker">In focus</span><h5>{item.title}</h5><p>{item.genre}</p><a href={item.href} target="_blank" rel="noreferrer">Explore this {kind==='TV'?'series':'film'} <Arrow/></a></div>
    </div>
    <div className="mr-grid" aria-label={kind==='Film'?'Choose a film':'Choose a TV show'}>{visibleItems.map(({entry,position:i})=><button key={entry.title} data-poster-index={i} className={`mr-poster${i===index?' is-selected':''}`} type="button" title={entry.title} aria-label={`View ${entry.title}, ${kind==='TV'?'TV series':'film'}`} aria-pressed={i===index} onClick={event=>select(i,event.detail===0)}><img src={entry.image} alt="" decoding="async"/></button>)}</div>
    {items.length>pageSize&&<div className="mr-shelf-navigation" role="group" aria-label={kind==='Film'?'Browse film posters':'Browse television posters'}><button type="button" aria-label={kind==='Film'?'Previous film posters':'Previous TV posters'} onClick={event=>select(((page-1+Math.ceil(items.length/pageSize))%Math.ceil(items.length/pageSize))*pageSize,event.detail===0)}><Arrow direction="back"/>Back</button><button type="button" aria-label={kind==='Film'?'Next film posters':'Next TV posters'} onClick={event=>select(((page+1)%Math.ceil(items.length/pageSize))*pageSize,event.detail===0)}>More {kind==='Film'?'films':'series'}<Arrow direction="next"/></button></div>}
  </section>
}

export default function MovieRoom({ samples }) {
  const [phoneShelf, setPhoneShelf] = useState('Film')
  const root = useRef(null)
  const films = useMemo(()=>samples.filter(item=>item.kind==='Film'),[samples])
  const series = useMemo(()=>samples.filter(item=>item.kind==='TV'),[samples])
  useEffect(()=>{
    samples.forEach(item=>{const image=new Image();image.src=item.image})
    const card=root.current.closest('.facts-modal-card'), previous=document.activeElement
    card.querySelector('.facts-modal-close')?.focus({preventScroll:true})
    const trap=event=>{
      if(event.key!=='Tab')return
      const nodes=[...card.querySelectorAll('button,a[href]')].filter(node=>!node.disabled&&node.getClientRects().length)
      if(event.shiftKey&&document.activeElement===nodes[0]){event.preventDefault();nodes.at(-1)?.focus()}
      else if(!event.shiftKey&&document.activeElement===nodes.at(-1)){event.preventDefault();nodes[0]?.focus()}
    }
    card.addEventListener('keydown',trap)
    return()=>{card.removeEventListener('keydown',trap);previous?.focus({preventScroll:true})}
  },[samples])
  return <div ref={root} className="movie-room" data-phone-shelf={phoneShelf}>
    <div className="mr-topline"><span>Beyond the CV</span><span>Off the clock</span></div>
    <div className="mr-heading"><div><h3>The screening room.</h3><p>Offbeat films. Unforgettable series.</p></div><div className="mr-header-posters" aria-hidden="true">{[films[0],films[2],series[0]].map(entry=><img key={entry.title} src={entry.image} alt=""/>)}</div></div>
    <div className="mr-phone-shelves" role="group" aria-label="Choose a screen shelf"><button type="button" aria-pressed={phoneShelf==='Film'} onClick={()=>setPhoneShelf('Film')}>Films</button><button type="button" aria-pressed={phoneShelf==='TV'} onClick={()=>setPhoneShelf('TV')}>TV shows</button></div>
    <div className="mr-layout"><ScreenPane items={films} kind="Film"/><ScreenPane items={series} kind="TV"/></div>
    <footer className="mr-footer"><span>Scroll a pane or select a poster to explore.</span><span>Browse beyond the obvious.</span></footer>
  </div>
}
