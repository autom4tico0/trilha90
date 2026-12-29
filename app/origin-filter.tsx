'use client'
import {useState} from 'react'
const choices=['Todas as bancas','Vunesp','FCC']
export function useOrigin(job:string){
 const key='trilha90:origem:'+job
 // QuestionHub and Simulations remount when the active job changes.
 // Restore synchronously so a saved FCC filter never flashes Vunesp results.
 const [{board,city},set]=useState(()=>{
  try{
   const [b,c]=JSON.parse(sessionStorage.getItem(key)||'[]')
   return {board:b===1||b===2?Number(b):0,city:c==='Todas'?'Todas':'Sorocaba'}
  }catch{return {board:0,city:'Sorocaba'}}
 })
 function change(b:number,c:string){
  set({board:b,city:c})
  try{sessionStorage.setItem(key,JSON.stringify([b,c]))}catch{}
 }
 // The only indexed collection is Vunesp, Sorocaba 2022.
 const available=board!==2
 const controls=<section className="panel pad"><div className="twin">
 <label>Município da prova<select value={city} onChange={e=>change(board,e.target.value)}><option>Sorocaba</option><option value="Todas">Todas as cidades</option></select></label>
 <label>Banca da prova<select value={board} onChange={e=>change(Number(e.target.value),city)}>{choices.map((name,i)=><option key={name} value={i}>{name}</option>)}</select></label>
 </div><p role="status">{available?'Acervo do cargo · 50 questões da Vunesp em Sorocaba (2022).':'Nenhuma prova verificada da FCC para este cargo. Altere a banca para consultar a Vunesp.'}</p></section>
 return {available,controls}
}
