import { useEffect, useMemo, useRef, useState } from 'react'
import steamLogo from '../assets/brands/brand-steam.svg?raw'
import valorantLogo from '../assets/brands/brand-valorant.svg?raw'
import youtubeLogo from '../assets/brands/brand-youtube.svg?raw'
import gameScenes from '../gameScenes.json'
import JournalSpreadCarousel from './ui/GameWorldCarousel.jsx'
import './gaming-room.css'

const profiles = [
  { name: 'Steam', handle: 'iSharik99', logo: steamLogo, tone: 'steam', href: 'https://steamcommunity.com/search/users/?text=isharik99' },
  { name: 'Valorant', handle: 'Echoplex', logo: valorantLogo, tone: 'valorant', href: 'https://tracker.gg/valorant/search?query=Echoplex' },
  { name: 'YouTube', handle: 'EchoPlex FPS', logo: youtubeLogo, tone: 'youtube', href: 'https://www.youtube.com/@echoplexfps' },
]

function Arrow({ direction = 1 }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={direction < 0 ? { transform: 'rotate(180deg)' } : undefined}><path d="M4 12h16m-6-6 6 6-6 6" /></svg>
}

export default function GamingRoom({ games, clips, onPreview }) {
  const priority = ['Ghost of Tsushima', 'Cyberpunk 2077', 'Outer Wilds', 'Far Cry 3']
  const library = useMemo(() => [...priority.map(title => games.find(game => game.title === title)).filter(Boolean), ...games.filter(game => !priority.includes(game.title))], [games])
  const [selected, setSelected] = useState(13)
  const [clipIndex, setClipIndex] = useState(0)
  const root = useRef(null)
  const gameWheel = useRef({ total: 0, last: 0 })
  const clipWheel = useRef({ total: 0, last: 0 })
  const featured = library[selected]
  const clip = clips[clipIndex]
  const select = index => setSelected((index + library.length) % library.length)
  const spreads = useMemo(() => library.map(game => ({ id:game.title, label:game.title, image:gameScenes[game.title] || game.image, alt:`Inside ${game.title}`, notes:[{x:8,y:76,w:82,title:game.title,body:game.genre,style:'ink'}] })), [library])

  useEffect(() => {
    const node = root.current
    const wheel = event => {
      if (window.innerWidth <= 650 || event.ctrlKey) return
      const clipArea = event.target.closest('.gr-film-layout')
      if (!clipArea && !event.target.closest('.gr-gallery')) return
      if (!clipArea && Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
      event.preventDefault()
      const state = (clipArea ? clipWheel : gameWheel).current
      const now = Date.now()
      if (now - state.last < 350) return
      state.total += event.deltaY || event.deltaX
      if (Math.abs(state.total) < 35) return
      const direction = Math.sign(state.total)
      state.total = 0; state.last = now
      if (clipArea) setClipIndex(index => (index + direction + clips.length) % clips.length)
      else setSelected(index => (index + direction + library.length) % library.length)
    }
    node.addEventListener('wheel', wheel, { passive: false })
    return () => node.removeEventListener('wheel', wheel)
  }, [clips.length, library.length])

  useEffect(() => {
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const card = root.current.closest('.facts-modal-card')
    card.querySelector('.facts-modal-close')?.focus({ preventScroll: true })
    const trap = event => {
      if (event.key !== 'Tab' || document.querySelector('.facts-preview-dialog[open]')) return
      const items = [...card.querySelectorAll('a[href], button, select')].filter(node => !node.disabled && node.getClientRects().length)
      if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items.at(-1)?.focus() }
      else if (!event.shiftKey && document.activeElement === items.at(-1)) { event.preventDefault(); items[0]?.focus() }
    }
    card.addEventListener('keydown', trap)
    return () => {
      document.body.style.overflow = previousOverflow
      card.removeEventListener('keydown', trap)
      previousFocus?.focus({ preventScroll: true })
    }
  }, [])

  return <div className="gaming-room" ref={root}>
    <div className="gr-topline"><svg viewBox="0 0 32 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><path d="M11 3h10c5 0 8 6 8 13 0 5-4 6-7 3l-3-2h-6l-3 2c-3 3-7 2-7-3C3 9 6 3 11 3Z" /><path d="M9 9v6m-3-3h6" /><circle cx="22" cy="10" r=".8" /><circle cx="25" cy="13" r=".8" /></svg><span>Beyond the CV / 01</span><svg className="gr-header-mark" viewBox="0 0 64 16" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true"><path d="M1 8h18m12-4v8m-4-4h8m10-4v8m8-6v4m8-4v4"/><circle cx="23" cy="8" r="1" fill="currentColor" stroke="none"/></svg></div>
    <div className="gr-layout">
      <aside className="gr-introduction">
        <span className="gr-eyebrow">After hours <i>/ Echoplex</i></span>
        <h3>Where I<br />reset.</h3>
        <span className="gr-offclock">off the clock <i /></span>
        <p className="gr-story">Some nights, it’s the precision.<br />Others, a world worth getting lost in.</p>
        <nav className="gr-profiles" aria-label="Gaming profiles">{profiles.map(profile => <a key={profile.name} href={profile.href} target="_blank" rel="noreferrer">
          <span className={`gr-brand gr-brand-${profile.tone}`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: profile.logo }} />
          <span><b>{profile.name}</b><small>{profile.handle}</small></span>
        </a>)}</nav>
        <div className="gr-room-mark" aria-hidden="true">
          <svg viewBox="0 0 180 60" fill="none" stroke="currentColor" strokeWidth="1">
            <path className="gr-mark-frame" d="M1 12V5h7m44 0h7v7M1 48v7h7m44 0h7v-7M71 30h64"/>
            <g className="gr-mark-controller"><path d="M22 19h16c7 0 11 7 11 16 0 6-5 8-9 4l-4-3H24l-4 3c-4 4-9 2-9-4 0-9 4-16 11-16Z"/><path d="M21 25v10m-5-5h10"/><circle cx="38" cy="27" r="1.5"/><circle cx="43" cy="32" r="1.5"/></g>
            <circle cx="142" cy="30" r="2" className="gr-mark-light"/>
            {[0,1,2].map(x=>[0,1,2].map(y=><circle key={`${x}-${y}`} cx={158+x*7} cy={23+y*7} r=".8" fill="currentColor" stroke="none"/>))}
          </svg>
        </div>
        <div className="gr-focus"><span />Competitive focus <b>Valorant</b></div>
      </aside>
      <div className="gr-collection">
        <div className="gr-gallery">
          <JournalSpreadCarousel title="Game worlds" className="gr-scene-carousel" height="clamp(270px, 38svh, 390px)" initialIndex={13} activeIndex={selected} autoPlay={false} onIndexChange={setSelected} spreads={spreads} />
        </div>
        <div className="gr-gallery-caption">
          <div aria-live="polite"><span>Worlds I stay for</span><i /><b>{featured.title}</b></div>
          <div className="gr-browse"><button type="button" onClick={() => select(selected - 1)} aria-label="Previous game"><Arrow direction={-1} /></button><label><span className="gr-sr-only">Choose from the full game library</span><select value={selected} onChange={event => select(Number(event.target.value))}>{library.map((game, index) => <option value={index} key={game.title}>{String(index + 1).padStart(2, '0')} / {library.length} · {game.title}</option>)}</select><span aria-hidden="true">{String(selected + 1).padStart(2, '0')} / {library.length}</span></label><button type="button" onClick={() => select(selected + 1)} aria-label="Next game"><Arrow /></button></div>
        </div>
        <section className="gr-films" aria-label="From my game room">
          <h4>From my game room</h4>
          <div className="gr-film-layout">
            <button type="button" className="gr-film-art" onClick={() => onPreview(clip)} aria-label={`Play ${clip.label}`} aria-haspopup="dialog">
              <img key={clip.videoId} src={`/images/game-scenes/clip-${clip.videoId}.jpg`} alt="" decoding="async" />
              <span className="gr-film-play"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m9 5 11 7-11 7Z" /></svg></span>
              <span className="gr-film-hint">Watch the moment</span>
            </button>
            <div className="gr-playlist" role="group" aria-label="Select a gameplay clip">{clips.map((item, index) => <button type="button" key={item.videoId} aria-pressed={index === clipIndex} onClick={() => setClipIndex(index)}><i /><span>{item.label}</span><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m9 5 11 7-11 7Z" /></svg></button>)}</div>
          </div>
        </section>
      </div>
    </div>
  </div>
}
