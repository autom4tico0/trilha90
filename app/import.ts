import { simplified,type Topic } from "./catalog";
export async function extract(file:File){
 if(!file.name.toLowerCase().endsWith('.pdf'))return file.text()
 const path=new URL('./reader/pdf.min.mjs',document.baseURI).href;
 const pdf=await import(/* @vite-ignore */ path);
 pdf.GlobalWorkerOptions.workerSrc=new URL('./reader/pdf.worker.min.mjs',document.baseURI).href
 const task=pdf.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false,useSystemFonts:true,disableFontFace:true})
 try{
  const doc=await task.promise;const pages=[]
  for(let i=1;i<=doc.numPages;i++){
   const page=await doc.getPage(i)
   const part=await page.getTextContent()
   let txt=''
   for(const it of part.items)if(it.str!=null)txt+=it.str+(it.hasEOL?'\n':' ')
   pages.push(txt);page.cleanup()
  }
  return pages.join('\n')
 }finally{await task.destroy()}
}
const makes=(s:string)=>s.trim().replace(/\s+/g,' ').replace(/^[\s•\-–*]+/,'').replace(/[.,;\s]+$/,'')
export function textProgram(raw:string,job:string){
 let clean=raw.replace(/\r/g,'').replace(/[ \t]+/g,' ').replace(/\n *\d{1,3} *\n/g,'\n').trim()
 const positions=[...simplified(clean).matchAll(/conteudos? programaticos?|objetos de avaliacao|programa das provas/g)]
 const start=positions.find(m=>m.index>clean.length*.25&&m.index<clean.length*.96)??positions[0];
 if(start)clean=clean.slice(start.index+start[0].length)
 clean=clean.split(/\n\s*ANEXO\s+(?:[IVXL]+|\d+)\b/i)[0].trim()
 const pieces=clean.split(/\n(?=\s*(?:cargo\s*)?\d{1,3}\s*[-–—]\s*[A-ZÀ-Ú])/i)
 const term=simplified(job.trim())
 const match=term&&pieces.slice(1).find(p=>simplified(p.slice(0,120)).includes(term))
 if(match)clean=pieces[0]+'\n'+match.replace(/^[^\n]+/,'')
 return clean.replace(/[-]\n(?=[a-zá-ú])/g,'').replace(/\n(?=[a-zá-ú])/g,' ').trim()
}
export function readTopics(raw:string){
 let area='Conteúdo geral'
 const topics:Topic[]=[];const seen=new Set<string>()
 const submit=(v:string)=>{
  const part=makes(v.replace(/^\d+(?:\.\d+)*[.)\-]?\s+/,''))
  if(part.length<2)return
  const key=simplified(area+part);if(seen.has(key))return
  seen.add(key)
  const title=part.length>105?part.slice(0,101)+'…':part;
  topics.push({id:'novo'+topics.length,area,title,weight:1,guide:part+(part.length>105?'.':'')+' • Explique o assunto sem consultar o material, dê um exemplo e resolva questões. Anote o que faltou lembrar.'})
 }
 const lines=raw.replace(/\. +([A-ZÁÉÍÓÚÃÕÇ][A-Za-zÀ-ú -]{2,52}): */g,'.\n$1: ').split(/\n+/)
 for(const line of lines){
  let l=makes(line);if(!l)continue;
  if(/^[^:]{2,75}:/.test(l)){area=makes(l.split(':')[0]);l=l.slice(l.indexOf(':')+1)}
  else if(/^([A-ZÀ-Ú \-]{5,65})$/.test(l)&&lines.length>1){area=l;continue}
  for(const v of l.split(/\s*[;•]\s*|\.\s+(?=[A-ZÀ-Ú0-9])|\s+\d+\.\d+\.?\s+/))submit(v)
 }
 return topics
}
const months='janeiro fevereiro marco abril maio junho julho agosto setembro outubro novembro dezembro'.split(' ')
export function interpret(s:string){
 const n=simplified(s)
 const date=n.match(/(\d{1,2})\s*(?:de\s+|[./-])([a-z]+|\d{1,2})\s*(?:de\s+|[./-])(20\d\d)/)
 const month=date?(Number(date[2])||months.indexOf(date[2])+1):0
 const day=date&&month?[date[3],String(month).padStart(2,'0'),date[1].padStart(2,'0')].join('-'):''
 const known=n.match(/\b(fcc|fgv|vunesp|cespe|cebraspe|cesgranrio|ibfc|instituto aocp|consulplan|quadrix)\b/i)
 const fields=s.split(/\b(?:prova|banca|disciplinas|mat[eé]rias|conte[uú]do|t[oó]picos|assuntos|data)\b/i);
 const r=s.match(/(?:disciplinas|mat[eé]rias|conte[uú]do|t[oó]picos|assuntos)\s*(?:s[aã]o\s+|de\s+)?[:\- ]*(.+?)(?=\b(?:prova|banca|data)\b|$)/i)
 const employer=fields[0].split(/,|\s+cargo (?:de )?|\s+para (?:o cargo de )?/i).map(makes).filter(Boolean)
 const b=s.match(/\bbanca\s+([^,.;]+?)(?=\s+(?:prova|mat[eé]rias|data|conte[uú]do)|$|[,.;])/i)
 return {name:employer.at(-1)?.replace(/^(?:novo )?concurso (?:para |d[aeo] )?/i,'')||'',org:employer.length>1?employer[0]:'',exam:day,board:known?.[0].toUpperCase()||b?.[1]||'',program:r?.[1].replace(/,|\s+e\s+/gi,'\n').trim()||''}
}


export function seedProgram(program:string,source:Topic[]){
 const common=Array.from(new Map(source.map(t=>[t.id,t])).values())
 const chunks=(program||'Português\nRaciocínio lógico').split(/\n+/).map(makes).filter(Boolean)
 return chunks.map(label=>{
  const key=simplified(label);
  const group=common.filter(t=>{
   if(/^(lingua portuguesa|portugues)$/.test(key))return t.id[0]==='p'
   if(/^(logica|raciocinio logico|matematica|raciocinio logico-matematico)$/.test(key))return t.id[0]==='m'
   if(/^(informatica|nocoes de informatica)$/.test(key))return t.id[0]==='f'
   return simplified(t.area)===key
  })
  return group.length?group[0].area+': '+group.map(t=>t.title).join('; '):label
 }).join('\n')
}
