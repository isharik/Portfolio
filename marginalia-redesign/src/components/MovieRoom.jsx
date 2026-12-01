import { useEffect, useMemo, useRef, useState } from 'react'
import './movie-room.css'

function OutwardArrow() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m7 17 10-10M7 7h10v10"/></svg>
}

export default function MovieRoom({ samples }) {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(samples[0])
  const [instant, setInstant] = useState(false)
  const root = useRef(null)
  const items = useMemo(()=>samples.filter(item=>filter==='All'||item.kind===(filter==='Films'?'Film':'TV')),[samples,filter])
  const choose = (item, keyboard = false) => { setInstant(keyboard); setSelected(item) }
  const changeFilter = (next, keyboard) => {
    setFilter(next)
    const first = samples.find(item=>next==='All'||item.kind===(next==='Films'?'Film':'TV'))
    if(first)choose(first,keyboard)
  }
  useEffect(()=>{
    samples.forEach(item=>{const image=new Image();image.src=item.image})
    const card=root.current.closest('.facts-modal-card')
    const previous=document.activeElement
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

  return <div ref={root} className="movie-room">
    <div className="mr-topline"><span>Beyond the CV</span><span>Movies & TV <i aria-hidden="true"/> The screening room</span></div>
    <div className="mr-heading"><h3>Stories that stay with you.</h3><p>Strange worlds, sharp stories, and the ones I keep returning to.</p></div>
    <div className="mr-toolbar"><div className="mr-filters" role="group" aria-label="Filter the screen shelf">{['All','Films','TV'].map(value=><button key={value} type="button" aria-pressed={filter===value} onClick={event=>changeFilter(value,event.detail===0)}>{value}<span>{samples.filter(item=>value==='All'||item.kind===(value==='Films'?'Film':'TV')).length}</span></button>)}</div><span>Select a poster to take a closer look.</span></div>
    <div className="mr-layout">
      <section className="mr-feature" aria-label="Selected title">
        <div className="mr-feature-art"><img key={selected.image} className={instant?'is-instant':''} src={selected.image} alt={`${selected.title} poster`} /></div>
        <div className="mr-feature-copy" aria-live="polite"><span className="mr-kicker">In focus <i aria-hidden="true">/</i> {selected.kind==='TV'?'TV series':'Film'}</span><h4>{selected.title}</h4><p>{selected.genre}</p><a href={selected.href} target="_blank" rel="noreferrer">Explore this {selected.kind==='TV'?'series':'film'} <OutwardArrow/></a></div>
      </section>
      <div className="mr-catalog" role="region" aria-label="Browse movie and TV posters" tabIndex={0}><div className="mr-grid">{items.map((item,index)=><button type="button" key={item.title} className={`mr-poster${selected.title===item.title?' is-selected':''}`} aria-pressed={selected.title===item.title} aria-label={`View ${item.title}, ${item.kind==='TV'?'TV series':'film'}`} onClick={event=>choose(item,event.detail===0)}><span className="mr-poster-art"><img src={item.image} alt="" decoding="async" loading={index<8?'eager':'lazy'}/><span aria-hidden="true"><OutwardArrow/></span></span><strong>{item.title}</strong><small>{item.genre}</small></button>)}</div></div>
    </div>
    <footer className="mr-footer"><span>{String(samples.length).padStart(2,'0')} titles <i aria-hidden="true">·</i> A personal screen shelf</span><span>Film and series details on TMDB <OutwardArrow/></span></footer>
  </div>
}
