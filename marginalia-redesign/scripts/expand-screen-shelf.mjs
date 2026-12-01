import { readFile, writeFile } from 'node:fs/promises'
import sharp from 'sharp'

// Public critic pages are the source for these additions; artwork is stored locally.
const films = [
 ['Timecrimes','time_crimes'],['The Vast of Night','the_vast_of_night'],['Upstream Color','upstream_color'],['The Man from Earth','the_man_from_earth'],
 ['The Quiet Earth','quiet_earth'],['Gattaca','gattaca'],['Dark City','dark_city'],['Strange Days','strange_days'],
 ['A Scanner Darkly','a_scanner_darkly'],['Ex Machina','ex_machina'],['Children of Men','children_of_men'],['Solaris','solaris_1972'],
 ['La Jetée','la_jetee'],['World on a Wire','world_on_a_wire'],['Under the Skin','under_the_skin_2013'],['After Yang','after_yang'],
 ['Beyond the Infinite Two Minutes','beyond_the_infinite_two_minutes'],['The Innocents','the_innocents_2021'],['The Wailing','the_wailing'],['Burning','burning_2018'],
 ['Memories of Murder','memories_of_murder'],['Cure','cure_1997'],['Perfect Blue','perfect_blue'],['Paprika','paprika'],
]
const shows = [
 ['Patriot','patriot'],['Rectify','rectify'],['Halt and Catch Fire','halt_and_catch_fire'],['The Bureau','the_bureau'],
 ['Detectorists','detectorists'],['Scavengers Reign','scavengers_reign'],['Lodge 49','lodge_49'],['The Knick','the_knick'],
 ['Hannibal','hannibal'],['The Terror','the_terror'],['The Returned','les_revenants'],['Person of Interest','person_of_interest'],
 ['Fringe','fringe'],['12 Monkeys','12_monkeys'],['Maniac','maniac_2018'],['Mr Inbetween','mr_inbetween'],
 ['Reservation Dogs','reservation_dogs'],['Somebody Somewhere','somebody_somewhere'],['My Brilliant Friend','my_brilliant_friend'],['The Americans','the_americans'],
 ['Giri/Haji','giri_haji'],['Pachinko','pachinko'],['Slow Horses','slow_horses'],['Black Bird','black_bird'],['Years and Years','years_and_years'],['Pantheon','pantheon'],
]
const existing = JSON.parse(await readFile(new URL('../src/screenShelf.json',import.meta.url),'utf8'))
const previousReviews = await readFile(new URL('../src/screenShelfReviews.json',import.meta.url),'utf8').then(JSON.parse).catch(()=>[])
const slug = title=>title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
const normalize = title=>slug(title.replace(/\s*\(\d{4}\)$/,'')).replace(/-/g,'')
const excluded = new Set(["the_vast_of_night","strange_days","a_scanner_darkly","solaris_1972","world_on_a_wire","memories_of_murder","perfect_blue","les_revenants","maniac_2018"])
const pending = [...films.map(([title,path])=>({title,path,kind:'Film'})),...shows.map(([title,path])=>({title,path,kind:'TV'}))].filter(item=>!excluded.has(item.path)&&!existing.some(entry=>entry.kind===item.kind&&entry.title===item.title))
const added=[], reviews=[], failures=[]
async function one(item) {
 const href=`https://www.rottentomatoes.com/${item.kind==='Film'?'m':'tv'}/${item.path}`
 const response=await fetch(href,{signal:AbortSignal.timeout(25000)})
 if(!response.ok)throw new Error(`HTTP ${response.status}`)
 const html=await response.text()
 const entries=[...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap(match=>{try{return [JSON.parse(match[1])]}catch{return []}})
 const data=entries.find(entry=>entry.image&&entry.name&&['Movie','TVSeries'].includes(entry['@type']))
 if(!data)throw new Error('No title metadata')
 if(normalize(data.name)!==normalize(item.title)&&!(item.title==='The Bureau'&&data.name==='Le bureau des légendes'))throw new Error(`Title mismatch: ${data.name}`)
 const score=Number(data.aggregateRating?.ratingValue)
 if(!Number.isFinite(score)||score<75)throw new Error(`Critic score unavailable or below selection threshold: ${score}`)
 const imageUrl=typeof data.image==='string'?data.image:data.image?.url
 if(!imageUrl)throw new Error('No verified artwork')
 const poster=await fetch(imageUrl,{signal:AbortSignal.timeout(25000)})
 if(!poster.ok)throw new Error(`Artwork HTTP ${poster.status}`)
 const raw=Buffer.from(await poster.arrayBuffer())
 const filename=`shelf-${slug(item.title)}.webp`
 const optimized=await sharp(raw).resize(300,450,{fit:'cover'}).webp({quality:85}).toBuffer()
 await writeFile(new URL(`../public/images/${filename}`,import.meta.url),optimized)
 const genre=(Array.isArray(data.genre)?data.genre[0]:data.genre)||'Drama'
 added.push({title:item.title,genre:genre==='Sci-Fi'?'Science fiction':genre,kind:item.kind,image:`/images/${filename}`,href})
 reviews.push({title:item.title,kind:item.kind,source:href,criticScore:score,reviews:data.aggregateRating.ratingCount,checkedOn:'2026-12-01'})
 process.stdout.write(`Added ${item.title}: critics ${score}\n`)
}
for(let i=0;i<pending.length;i+=4)await Promise.all(pending.slice(i,i+4).map(item=>one(item).catch(error=>{failures.push({title:item.title,error:error.message});process.stdout.write(`Check ${item.title}: ${error.message}\n`)})))
const ordered=[...existing,...pending.map(item=>added.find(entry=>entry.kind===item.kind&&entry.title===item.title)).filter(Boolean)]
await writeFile(new URL('../src/screenShelf.json',import.meta.url),JSON.stringify(ordered,null,2)+'\n')
await writeFile(new URL('../src/screenShelfReviews.json',import.meta.url),JSON.stringify([...previousReviews,...reviews],null,2)+'\n')

process.stdout.write(`Finished: ${added.length} added, ${failures.length} need review.\n`)
