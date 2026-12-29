'use client'
import {useState} from 'react'
import {papers} from './papers'

// These are the only verified cadernos in the pilot. FCC is a target, not a source yet.
const boards=['Vunesp','FCC']
type Filters={boards:string[],city:string,year:string}
export function readFilters(raw:string|null):Filters{
 const defaults={boards:[],city:'Sorocaba',year:''}
 try{
  const saved=JSON.parse(raw||'null')
  if(!saved)return defaults
  // Retain the existing tab's single-board preferences after upgrade.
  const [selection,city,year]=saved
  const picked=Array.isArray(selection)?boards.filter(b=>selection.includes(b)):
   selection===1?['Vunesp']:selection===2?['FCC']:[]
  return {boards:picked,city:city==='Todas'?'Todas':'Sorocaba',year:year==='2022'?'2022':''}
 }catch{return defaults}
}
export function eligible(job:string,selection:Filters){
 if((selection.boards.length&&!selection.boards.includes('Vunesp'))||
    !['Todas','Sorocaba'].includes(selection.city)||!['','2022'].includes(selection.year))return []
 return papers[job]??[]
}
export function useOrigin(job:string){
 const key='trilha90:origem:'+job
 const [filters,set]=useState(()=>{
  try{return readFilters(sessionStorage.getItem(key))}catch{return readFilters(null)}
 })
 const {city,year}=filters
 function change(patch:Partial<Filters>){
  const next={...filters,...patch}
  set(next)
  try{sessionStorage.setItem(key,JSON.stringify([next.boards,next.city,next.year]))}catch{}
 }
 const pool=eligible(job,filters),available=pool.length>0
 const controls=<section className="panel pad">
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
