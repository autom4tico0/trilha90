// Shared by API and local recovery. Keep extra fields from earlier versions.
import {papers} from './papers'
import {index} from './bank'
import {LIMIT,type Draft} from './simulations'

function record(value:unknown):value is Record<string,unknown>{
 return !!value && typeof value==='object' && !Array.isArray(value)
}
const text=(v:unknown)=>typeof v==='string'
const count=(v:unknown):v is number=>typeof v==='number'&&Number.isSafeInteger(v)&&v>=0
const choice=(v:unknown)=>typeof v==='number'&&Number.isInteger(v)&&v>=-1&&v<=4
const optionalText=(v:unknown)=>v===undefined||text(v)
const optionalFlag=(v:unknown)=>v===undefined||typeof v==='boolean'
function date(v:unknown){
 if(!text(v)||!/^\d{4}-\d\d-\d\d$/.test(v))return false
 const t=Date.parse(v)
 return Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===v
}
function validTopics(items:unknown){
 return Array.isArray(items)&&items.every(t=>record(t)&&[t.id,t.title,t.area,t.guide].every(text)&&
  typeof t.weight==='number'&&Number.isFinite(t.weight)&&t.weight>0)&&new Set(items.map(t=>t.id)).size===items.length
}
function validDraft(d:unknown,job:string):d is Draft{
 if(!record(d)||!text(d.id)||!Array.isArray(d.ids)||d.ids.length!==50||new Set(d.ids).size!==50||
    !d.ids.every(text)||!Array.isArray(d.picks)||!d.picks.every(choice)||d.picks.length!==50||
    !Array.isArray(d.flags)||!d.flags.every(f=>typeof f==='boolean')||d.flags.length!==50||
    !count(d.pos)||d.pos>=50||!count(d.spent)||d.spent>LIMIT||
    !(d.since===null||count(d.since)&&d.since<=8640000000000000-LIMIT))return false
 // An old sitting may be archived, never resumed with a mix of legacy and real questions.
 if(!index.get(d.ids[0])?.source)return d.ids.every(id=>index.has(id)&&!index.get(id)?.source)
 return Object.hasOwn(papers,job)&&d.ids.every((id,i)=>id===papers[job][i]?.id)
}
function validPlan(p:unknown){
 if(!record(p)||!text(p.id)||![p.name,p.org,p.board].every(text)||!date(p.exam)||!Array.isArray(p.days)||
    !record(p.notes)||!Array.isArray(p.sessions)||!Array.isArray(p.attempts))return false
 if(!p.days.every(d=>count(d)&&d<=6)||!count(p.minutes)||!Object.values(p.notes).every(text))return false
 if(p.weekly!==undefined&&(!Array.isArray(p.weekly)||p.weekly.length!==7||
    !p.weekly.every(x=>count(x)&&x<=720&&x%15===0)))return false
 if(p.topics===undefined&&!Object.hasOwn(papers,p.id))return false
 if(p.videos!==undefined&&(!record(p.videos)||!Object.values(p.videos).every(v=>record(v)&&
    [v.opened,v.attempt,v.seen].every(optionalText)&&[v.useful,v.failed].every(optionalFlag))))return false
 if(p.topics!==undefined&&(!Array.isArray(p.topics)||!p.topics.length||!validTopics(p.topics)))return false
 if(p.archivedTopics!==undefined&&!validTopics(p.archivedTopics))return false
 if(!p.sessions.every(s=>record(s)&&text(s.id)&&text(s.topic)&&date(s.day)&&text(s.kind)&&count(s.min)))return false
 const exams=p.exams===undefined?[]:p.exams
 if(!Array.isArray(exams)||!exams.every(e=>{
  if(!record(e)||!text(e.id)||!date(e.day)||!count(e.seconds)||!count(e.general)||!count(e.specific)||
     !count(e.correct)||!count(e.empty)||!optionalFlag(e.expired))return false
  const cut=e.generalCount??25
  return count(cut)&&cut<=50&&e.general<=cut&&e.specific<=50-cut&&e.correct===e.general+e.specific&&e.correct+e.empty<=50
 })||new Set(exams.map(e=>e.id)).size!==exams.length)return false
 const draft=p.draft
 if(draft!=null&&(p.topics!==undefined||!validDraft(draft,p.id)||exams.some(e=>e.id===draft.id)))return false
 return p.attempts.every(a=>Array.isArray(a)
  ? count(a[0])&&a[0]<exams.length&&text(a[1])&&text(a[2])&&choice(a[3])&&[0,1].includes(a[4])&&
    optionalText(a[5])&&optionalFlag(a[6])
  : record(a)&&text(a.id)&&text(a.topic)&&date(a.day)&&count(a.n)&&a.n>0&&count(a.ok)&&a.ok<=a.n&&
    [a.note,a.question,a.examId].every(optionalText)&&optionalFlag(a.resolved)&&(a.pick===undefined||choice(a.pick)))
}
export function validState(data:unknown){
 return record(data)&&text(data.active)&&text(data.user)&&Array.isArray(data.shared)&&
  data.shared.every(c=>record(c)&&[c.id,c.front,c.back,c.author].every(text))&&
  Array.isArray(data.plans)&&data.plans.length>0&&data.plans.every(validPlan)&&
  data.plans.some(p=>p.id===data.active)&&new Set(data.plans.map(p=>p.id)).size===data.plans.length
}
