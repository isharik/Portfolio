import { SpotifyMark } from './ui/FactsMediaPreview'

const rooms = [
  { label:'After hours / Echoplex', heading:'Where I reset.', note:'Some nights, precision. Others, a world worth getting lost in.', description:'Step into the worlds I return to, the games that reward curiosity, and the moments I keep from a good round.', tags:['Game worlds','Clips & profiles'] },
  { label:'Web3 / Field notes', heading:'Making the complex worth reading.', note:'Ideas, products, and people behind the ecosystem.', description:'Notes from the chains I explore, the products I build, and the people making them matter. The story behind the technology.', tags:['On-chain ideas','Builder stories'] },
  { label:'Off the clock / Screening room', heading:'The screening room.', note:'Offbeat films. Unforgettable series.', description:'Strange worlds, sharp stories, and the ones that follow you past the credits. Pick a poster and find your next watch.', tags:['Films','TV shows'] },
  { label:'On rotation / Listening room', heading:'Music, on repeat.', note:'A few favourites. A few finds. All worth a listen.', description:'Browse the shelf, pick a record, and give it eleven seconds. A small collection for whatever the day sounds like.', tags:['Records','Favourite finds'] },
  { label:'Photography / Fieldwork', heading:'A slower way of seeing.', note:'Small details, unexpected turns, and frames worth keeping.', description:'Passing skies, unplanned turns, and the small details that become a story when you stop to look. A little closer, a little slower.', tags:['Visual stories','Small details'] },
]

function RoomMark({ index }) {
  const paths = [
    <><path d="M7 7h10c2 0 3 2 3.5 5l.5 3c.5 3-2 4-4 1l-1-1H8l-1 1c-2 3-4.5 2-4-1l.5-3C4 9 5 7 7 7Z"/><path d="M7 10v4m-2-2h4m6-1h.01m3 2h.01"/></>,
    <><path d="m12 2 9 10-9 10L3 12 12 2Zm0 0v20M3 12h18"/><circle cx="12" cy="12" r="2"/></>,
    <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4m-4 6h4m10-6h4m-4 6h4m-11-5 5 3-5 3v-6Z"/></>,
    <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 6a6 6 0 0 1 6 6M6 12a6 6 0 0 0 6 6"/></>,
    <><path d="M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></>,
  ]
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[index]}</svg>
}

export default function InterestCardContent({ index, title, active, onExplore }) {
  const room = rooms[index]
  return <div className="facts-accordion-content facts-card-editorial" aria-hidden={!active}>
    <div className="facts-card-top" aria-hidden="true"><span className="facts-card-mark"><RoomMark index={index}/></span><span className="facts-card-kicker">{room.label}</span><span className="facts-accordion-index">{String(index+1).padStart(2,'0')}</span></div>
    {index===3&&<div className="facts-music-composition" aria-hidden="true"><span className="facts-music-brand"><SpotifyMark size={24}/><b>Spotify</b></span><span className="facts-music-bars">{[9,17,24,13,20,10,16].map((height,i)=><i key={i} style={{height}}/>)}</span><span className="facts-music-caption">On repeat</span></div>}
    <div className="facts-card-panel">
      <span className="facts-card-accessible">{room.heading} {room.description}</span>
      <div className="facts-card-story" aria-hidden="true"><strong>{room.heading}</strong><span>{room.note}</span></div>
      <div className="facts-accordion-details" aria-hidden="true"><span className="facts-accordion-description">{room.description}</span><span className="facts-accordion-tags">{room.tags.map(tag=><span key={tag}>{tag}</span>)}</span></div>
      <div className="facts-accordion-meta"><span className="facts-accordion-title">{title}</span><button type="button" className="facts-accordion-cta" tabIndex={active?0:-1} aria-label={`Explore ${title}`} aria-haspopup="dialog" onClick={onExplore}><span>Explore</span><i aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="m7 17 10-10M7 7h10v10"/></svg></i></button></div>
    </div>
  </div>
}
