// Shared by the API and local recovery. Keep extra fields from earlier versions.
function record(value:unknown):value is Record<string,unknown>{
 return !!value && typeof value==='object' && !Array.isArray(value)
}
const text=(value:unknown)=>typeof value==='string'
const count=(value:unknown)=>typeof value==='number' && Number.isSafeInteger(value) && value>=0
const choice=(value:unknown)=>typeof value==='number' && Number.isInteger(value) && value>=-1 && value<=4
function validPlan(p:unknown){
 if(!record(p)||![p.name,p.id,p.org,p.board,p.exam].every(text)||!Array.isArray(p.days)||
    !record(p.notes)||!Array.isArray(p.sessions)||!Array.isArray(p.attempts))return false
 if(!p.days.every(d=>count(d)&&d<=6)||!count(p.minutes)||!Object.values(p.notes).every(text))return false
 if(p.topics===undefined&&!['ti','tel','aud'].includes(String(p.id)))return false
 if(p.videos!==undefined&&(!record(p.videos)||!Object.values(p.videos).every(record)))return false
 if(p.topics!==undefined&&(!Array.isArray(p.topics)||!p.topics.every(t=>record(t)&&[t.id,t.title,t.area,t.guide].every(text))))return false
 if(!p.sessions.every(s=>record(s)&&text(s.topic)&&text(s.day)&&count(s.min)))return false
 const exams=p.exams??[]
 if(!Array.isArray(exams)||!exams.every(e=>record(e)&&text(e.id)&&text(e.day)&&count(e.seconds)))return false
 const d=p.draft
 if(d!=null&&(!record(d)||!text(d.id)||!Array.isArray(d.ids)||!d.ids.length||!d.ids.every(text)||
    !Array.isArray(d.picks)||!d.picks.every(choice)||d.picks.length!==d.ids.length||
    !Array.isArray(d.flags)||!d.flags.every(f=>typeof f==='boolean')||d.flags.length!==d.ids.length||!count(d.pos)||Number(d.pos)>=d.ids.length||
    !count(d.spent)||!(d.since===null||count(d.since))))return false
 return p.attempts.every(a=>Array.isArray(a)
  ? count(a[0])&&a[0]<exams.length&&text(a[1])&&text(a[2])&&choice(a[3])&&[0,1].includes(a[4])
  : record(a)&&text(a.topic)&&text(a.day)&&count(a.n)&&count(a.ok)&&Number(a.ok)<=Number(a.n))
}
export function validState(data:unknown){
 return record(data)&&text(data.active)&&text(data.user)&&Array.isArray(data.shared)&&
  data.shared.every(c=>record(c)&&[c.id,c.front,c.back,c.author].every(text))&&
  Array.isArray(data.plans)&&data.plans.length>0&&data.plans.every(validPlan)&&
  data.plans.some(p=>p.id===data.active)&&new Set(data.plans.map(p=>p.id)).size===data.plans.length
}
