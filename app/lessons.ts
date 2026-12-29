import videos from './videos.json'
import type {Attempt,Plan} from './engine'
export type Clip={id:string,topic:string,title:string,channel:string,start?:number,checked:string}
export const clips=videos as Clip[]
export const byTopic=new Map<string,Clip[]>()
for(const v of clips){
 const list=byTopic.get(v.topic)??[]
 list.push(v)
 byTopic.set(v.topic,list)
}
const specific:Record<string,string[]>={
 'PMSO2102-006-15':['bOwq8PFHuKU','JXgI3GXtVg8','l0JoOwA8aV4'],
 'PMSO2102-007-31':['AzChOSS0zfw','rbMTbONNV9k'],
 'PMSO2102-007-36':['pXIooNMhZuk','McKNP3g6VBA'],
 'PMSO2102-007-43':['LidVOjibOIw','S7KHWhi61qg'],
 'PMSO2102-007-42':['bn7eJWwNmEg','fplzqoPmSGM']
}
export function incorrect(a:Attempt){return a.pick!==-1&&a.n>a.ok}
export function recommendations(p:Plan,topic:string,attempt?:Attempt,errorCount?:number){
 if(p.draft||p.topics||attempt&&!incorrect(attempt))return []
 const preferred=specific[attempt?.question??'']
 const available=(byTopic.get(topic)??[]).filter(v=>(!preferred||preferred.includes(v.id))&&!p.videos?.[v.id]?.failed)
 const errors=errorCount??p.attempts.filter(a=>a.topic===topic&&incorrect(a)).length
 const offset=available.length?Math.max(0,errors-1)%available.length:0
 const ordered=preferred?available.slice().sort((a,b)=>preferred.indexOf(a.id)-preferred.indexOf(b.id)):available
 const rotated=ordered.slice(offset).concat(ordered.slice(0,offset))
 const history=(v:Clip)=>p.videos?.[v.id]
 const rank=(v:Clip)=>Number(!!history(v)?.seen)*2+Number(!!history(v)?.opened)+Number(history(v)?.useful===false)*4
 return rotated.sort((a,b)=>rank(a)-rank(b)||(history(a)?.opened??'').localeCompare(history(b)?.opened??''))
}
export function pendingVideos(p:Plan){
 const pending=new Set<string>()
 if(p.draft||p.topics)return pending
 const latest=new Map<string,Attempt>()
 const errors=new Map<string,number>()
 for(const a of p.attempts){
  if(a.pick!==-1)latest.set(a.topic,a)
  if(incorrect(a))errors.set(a.topic,(errors.get(a.topic)??0)+1)
 }
 for(const [id,a] of latest){
  if(!incorrect(a)||a.resolved)continue
  const linked=recommendations(p,id,a,errors.get(id))
  if(linked.some(v=>p.videos?.[v.id]?.seen&&p.videos[v.id].attempt===a.id))continue
  if(linked.length)pending.add(id)
 }
 return pending
}
export function groupedErrors(records:Attempt[],p:Plan){
 const counts=new Map<string,number>()
 for(const a of records)if(incorrect(a))counts.set(a.topic,(counts.get(a.topic)??0)+a.n-a.ok)
 const previous=new Map<string,number>()
 for(const a of p.attempts)if(incorrect(a))previous.set(a.topic,(previous.get(a.topic)||0)+1)
 return Array.from(counts).sort(([a,n],[b,m])=>m-n||(previous.get(b)||0)-(previous.get(a)||0))
}
