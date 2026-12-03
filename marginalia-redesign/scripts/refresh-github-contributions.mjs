import { writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

export const source = 'https://github.com/users/isharik/contributions'

export function parseContributionCalendar(html) {
  const heading=html.match(/id="js-contribution-activity-description"[^>]*>([\s\S]*?)<\/h2>/)?.[1]
  if(!heading)throw new Error('GitHub contribution heading is missing')
  const total=Number(heading.replace(/[^\d]/g,''))
  const labels=new Map([...html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/g)].map(match=>[match[1],match[2].replace(/<[^>]*>/g,'').trim()]))
  const days=[]
  for(const match of html.matchAll(/<td\b[^>]*class="[^"]*\bContributionCalendar-day\b[^"]*"[^>]*>/g)){
    const cell=match[0],date=cell.match(/data-date="(\d{4}-\d{2}-\d{2})"/)?.[1]
    if(!date)continue
    const id=cell.match(/\sid="([^"]+)"/)?.[1],label=labels.get(id)
    if(!label)throw new Error(`Missing contribution tooltip for ${date}`)
    const count=/^No contributions\b/.test(label)?0:Number(label.match(/^([\d,]+) contributions?\b/)?.[1]?.replaceAll(',',''))
    if(!Number.isInteger(count)||count<0)throw new Error(`Invalid contribution count for ${date}`)
    days.push({date,count,level:Number(cell.match(/data-level="(\d)"/)?.[1]||0)})
  }
  days.sort((a,b)=>a.date.localeCompare(b.date))
  if(days.length<365||new Set(days.map(day=>day.date)).size!==days.length)throw new Error('Incomplete or duplicate contribution calendar')
  if(days.reduce((sum,day)=>sum+day.count,0)!==total)throw new Error('Daily counts do not match GitHub’s annual total')
  return {username:'isharik',source,updatedAt:new Date().toISOString(),from:days[0].date,to:days.at(-1).date,total,days}
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const response=await fetch(source,{headers:{'User-Agent':'isharik-portfolio-calendar-refresh'},signal:AbortSignal.timeout(30000)})
  if(!response.ok)throw new Error(`GitHub calendar returned HTTP ${response.status}`)
  const calendar=parseContributionCalendar(await response.text())
  await writeFile(new URL('../src/githubContributions.json',import.meta.url),JSON.stringify(calendar,null,2)+'\n')
  console.log(`Saved ${calendar.total} contributions across ${calendar.days.length} dated cells, ending ${calendar.to}.`)
}
