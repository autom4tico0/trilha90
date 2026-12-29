'use client'
import {useState} from 'react'
import {Copy} from 'lucide-react'
import {zipSync} from 'fflate'
import {portable} from './progress'
export async function cleanCopy(base:URL){
 const files:Record<string,Uint8Array>=Object.create(null)
 const manifest='trilha90-manifest.json'
 async function read(path:string){
  const res=await fetch(new URL(path,base),{redirect:'error',cache:'no-store',credentials:'same-origin'})
  if(!res.ok)throw Error('Arquivo ausente')
  return new Uint8Array(await res.arrayBuffer())
 }
 const raw=await read(manifest)
 const list:{path:string,html?:string,sha256:string}[]=JSON.parse(new TextDecoder().decode(raw))
 if(!Array.isArray(list)||list.length>80)throw Error('Manifesto inválido')
 for(const {path,html,sha256} of list){
  if(!/^(?:index\.html|(?:trilha|favicon)\.svg|(?:reader|fonts|assets|icons)\/[\w.-]+)$/.test(path)||path.includes('..')||files[path])throw Error('Arquivo inválido')
  // Hosting can rewrite or redirect index.html, so use the original in the manifest.
  const data=path==='index.html'&&html?new TextEncoder().encode(html):await read(path)
  const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',data))
  if(Array.from(digest,b=>b.toString(16).padStart(2,'0')).join('')!==sha256)throw Error('Verificação falhou · '+path)
  files[path]=data
 }
 if(!files['index.html'])throw Error('Página inicial ausente')
 files[manifest]=raw
 return zipSync(files,{level:4})
}
export function CopySite(){
 const [busy,start]=useState(false),[message,say]=useState('')
 async function download(){
  start(true);say('Conferindo os arquivos…')
  try{
   const bytes=await cleanCopy(new URL(portable?'./':'/copia/',document.baseURI))
   const href=URL.createObjectURL(new Blob([new Uint8Array(bytes)],{type:'application/zip'}))
   const link=document.createElement('a')
   link.href=href;link.download='Trilha90-Dist.zip';link.click()
   setTimeout(()=>URL.revokeObjectURL(href),60000)
   say('Cópia verificada. Extraia o ZIP e sirva a pasta em HTTPS ou localhost.')
  }catch{say('Não foi possível verificar a cópia. Confira a conexão, abra a versão compilada por HTTPS e tente de novo.')}
  finally{start(false)}
 }
 return <div className="stack"><h3>Cópia do site</h3>
  <p>Baixe o aplicativo em ZIP sem nome, respostas ou tempo de estudo. Na cópia, o progresso fica apenas no navegador.</p>
  <button type="button" className="btn white" onClick={download} disabled={busy}><Copy/>Copiar site</button>
  <small role="status">{message}</small></div>
}
