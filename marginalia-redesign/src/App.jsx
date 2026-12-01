import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { SiteChrome } from './components/Chrome'
import { About, Cover, Education, Experience, Facts, Footer, Projects, Skills, ThankYou } from './components/Sections'
import Preloader from './components/Preloader'
import CreativeWork from './components/CreativeWork'
import './components/more-soon.css'
import { warmGameScenes } from './utils/gameSceneCache'

const ScribbleStorm404 = lazy(() => import('./components/ui/scribble-storm-404.jsx'))

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('marginalia-theme') || 'light')
  const [moreSoon, setMoreSoon] = useState(() => window.location.pathname.replace(/\/$/, '') === '/more-soon')
  const [ready, setReady] = useState(() => window.location.pathname.replace(/\/$/, '') === '/more-soon')
  const finishLoading = useCallback(() => setReady(true), [])
  useEffect(() => { warmGameScenes() }, [])
  const navigatePage = useCallback((event, next) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    window.history.pushState(null, '', next ? '/more-soon' : '/#home')
    setMoreSoon(next)
  }, [])

  useEffect(() => {
    const onPopState = () => setMoreSoon(window.location.pathname.replace(/\/$/, '') === '/more-soon')
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    const frame = requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' }))
    return () => cancelAnimationFrame(frame)
  }, [moreSoon])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('marginalia-theme', theme)
  }, [theme])

  useEffect(() => {
    if (!ready) return
    // Experience owns its full-height scroll stage. Applying the generic
    // section fade to that sticky container can hide it before its map ends.
    const nodes = [...document.querySelectorAll('.reveal, .sheet')]
      .filter(node => node.id !== 'experience')
    nodes.forEach(node => node.classList.add('scroll-reveal'))
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(node => node.classList.add('is-visible'))
      return
    }
    // A reveal is a one-way state. Toggling it back off around an
    // intersection threshold made completed sections replay their vertical
    // transition while the reader continued down the page, causing flicker.
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.08, rootMargin: '-4% 0px -4%' })
    nodes.forEach(node => observer.observe(node))
    const cover = document.getElementById('home')
    const ambientObserver = new IntersectionObserver(([entry]) => {
      cover.classList.toggle('is-offscreen', !entry.isIntersecting)
    })
    if (cover) ambientObserver.observe(cover)
    return () => {
      observer.disconnect()
      ambientObserver.disconnect()
    }
  }, [ready])

  if (!ready) return <Preloader onComplete={finishLoading} />

  return (
    <>
    <div className="portfolio" hidden={moreSoon}>
      <SiteChrome theme={theme} onMoreSoon={event => navigatePage(event, true)} onTheme={() => setTheme(value => value === 'light' ? 'dark' : 'light')} />
      <main>
        <Cover />
        <About />
        <Education />
        <Experience />
        <Skills />
        <Projects />
        <CreativeWork />
        <Facts />
        <ThankYou />
      </main>
      <Footer theme={theme} />
    </div>
    {moreSoon && <main className="more-soon-page">
      <Suspense fallback={<div className="more-soon-loading" role="status">Opening a little detour…</div>}>
        <ScribbleStorm404 className="more-soon-scene" homeHref="/#home" onHome={event => navigatePage(event, false)} />
      </Suspense>
    </main>}
    </>
  )
}
