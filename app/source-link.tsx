import {ExternalLink} from 'lucide-react'
import type {Exercise} from './bank'
import {appealUrl} from './papers'
export function SourceLink({item,corrected=false}:{item:Exercise,corrected?:boolean}){
 const s=item.source
 if(!s)return <small>Arquivo autoral · histórico do protótipo</small>
 return <div className="proofSource">
  <small>Vunesp · Sorocaba 2022 · Caderno {s.book} · Questão {s.n}</small>
  <div className="actions"><a className="link" target="_blank" rel="noopener noreferrer" href={s.url}>Abrir prova na página {s.page}<ExternalLink size={15}/></a>
  {corrected&&<><a className="link" target="_blank" rel="noopener noreferrer" href={s.key}>Gabarito</a><a className="link" target="_blank" rel="noopener noreferrer" href={appealUrl}>Recursos</a></>}</div>
  {!corrected&&<small>Leia o enunciado e as alternativas no PDF original. Marque aqui a letra escolhida.</small>}
 </div>
}
