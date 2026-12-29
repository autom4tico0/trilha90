'use client'
import {useState} from 'react'
import {papers} from './papers'

// These are the only verified cadernos in the pilot. FCC is a target, not a source yet.
const boards=['Vunesp','FCC']
type Filters={boards:string[],city:string,year:string,invalid?:boolean}
const defaults:Filters={boards:[],city:'Sorocaba',year:''}
export function readFilters(raw:string|null):Filters{
 if(raw===null)return defaults
 const invalid={...defaults,invalid:true}
 try{
  const saved=JSON.parse(raw)
  if(!Array.isArray(saved))return invalid
  const [selection,city,year='']=saved
  const picked=Array.isArray(selection)?selection:
   selection===0?[]:selection===1?['Vunesp']:selection===2?['FCC']:null
  if(!picked||!picked.every(b=>boards.includes(b))||!['Todas','Sorocaba'].includes(city)||
     !['','2022'].includes(year))return invalid
  return {boards:[...new Set<string>(picked)],city,year}
 }catch{return invalid}
}
export function eligible(job:string,selection:Filters){
 if(selection.invalid||(selection.boards.length&&!selection.boards.includes('Vunesp'))||
    !['Todas','Sorocaba'].includes(selection.city)||!['','2022'].includes(selection.year))return []
 return Object.hasOwn(papers,job)?papers[job]:[]
}
function load(job:string){
 try{return readFilters(sessionStorage.getItem('trilha90:origem:'+job))}catch{return defaults}
}
export function useOrigin(job:string){
 // One selection for every training entry point. Storage can be unavailable in private mode.
 const [byJob,set]=useState(()=>new Map(Object.keys(papers).map(id=>[id,load(id)])))
 const filters=byJob.get(job)??defaults
 const {city,year}=filters
 function change(patch:Partial<Filters>){
  const next={...filters,...patch}
  set(current=>new Map(current).set(job,next))
  try{sessionStorage.setItem('trilha90:origem:'+job,JSON.stringify([next.boards,next.city,next.year]))}catch{}
 }
 const pool=eligible(job,filters),available=pool.length>0
 const controls=filters.invalid?<section className="panel pad">
  <p role="alert">A seleção de origem salva não está disponível. Escolha novamente para começar um treino.</p>
  <button type="button" className="btn white" onClick={()=>change({...defaults,invalid:false})}>Usar todas as bancas de Sorocaba</button>
 </section>:<section className="panel pad">
  <div className="twin">
   <label>Município da prova<select value={city} onChange={e=>change({city:e.target.value})}><option>Sorocaba</option><option value="Todas">Todas as cidades</option></select></label>
   <label>Ano da prova<select value={year} onChange={e=>change({year:e.target.value})}><option value="">Todos os anos</option><option>2022</option></select></label>
  </div>
  <fieldset className="originBoards"><legend>Bancas da prova</legend><div className="actions">
   <button className="btn white" type="button" aria-pressed={filters.boards.length===0} onClick={()=>change({boards:[]})}>Todas as bancas</button>
   {boards.map(b=>{
    const selected=filters.boards.includes(b)
    return <button type="button" className="btn white" key={b} aria-pressed={selected}
     disabled={selected&&filters.boards.length===1}
     onClick={()=>change({boards:selected?filters.boards.filter(x=>x!==b):[...filters.boards,b]})}>{b}</button>
   })}
  </div></fieldset>
  <p role="status">{available?pool.length+' questões da Vunesp em Sorocaba (2022).'+(filters.boards.includes('FCC')?' A FCC ainda não tem questões verificadas.':''):'Nenhuma prova verificada da FCC para este cargo. Selecione Vunesp para consultar a prova de 2022.'}</p>
 </section>
 return {available,controls,pool}
}
