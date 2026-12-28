import {papers,type Source} from './papers'
import portugues from './questions/portugues.json'
import logica from './questions/logica.json'
import sistemas from './questions/sistemas.json'
import telefonista from './questions/telefonista.json'
import auditor from './questions/auditor.json'
import type {Topic} from './catalog'

// IDs and the canonical answer order are permanent, including the 42 legacy question IDs.
export type Exercise = {source?:Source,id:string,topic:string,prompt:string,options:string[],answer:number,explain:string};
export const bank:Exercise[]=[...portugues,...logica,...sistemas,...telefonista,...auditor]
export const index=new Map([...bank,...Object.values(papers).flat()].map(q=>[q.id,q]))
export function forTopics(topics:Topic[]){
 const eligible=new Set(topics.map(t=>t.id))
 return bank.filter(q=>eligible.has(q.topic))
}
