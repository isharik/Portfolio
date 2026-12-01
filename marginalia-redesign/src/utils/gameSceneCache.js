import scenes from '../gameScenes.json'

// Keep decoded images alive so the two faces of each card share a warm resource.
const cache = new Map()
let warming
export function preloadGameScene(src) {
  if (cache.has(src)) return cache.get(src).ready
  const image = new Image()
  image.decoding = 'async'
  image.fetchPriority = 'low'
  const ready = new Promise(resolve => {
    image.onload = () => image.decode().catch(() => {}).then(resolve)
    image.onerror = resolve
  })
  cache.set(src, { image, ready })
  image.src = src
  return ready
}

export function warmGameScenes() {
  if (warming) return warming
  const first = ['Sekiro: Shadows Die Twice', 'Death Stranding', 'Far Cry 5', 'Control', 'Ghost of Yōtei']
  const sources = [...new Set([...first.map(title => scenes[title]), ...Object.values(scenes), ...['H0FTvvO9M-M', 'WXv7XTAmK7Q', 'ZXEWtwVu60M'].map(id => `/images/game-scenes/clip-${id}.jpg`)].filter(Boolean))]
  warming = Promise.all(Array.from({ length: 3 }, async () => {
    while (sources.length) await preloadGameScene(sources.shift())
  }))
  return warming
}
