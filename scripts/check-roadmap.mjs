// Validate structural consistency, never interpret a status as proof of its evidence.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {pathToFileURL} from 'node:url'

const states=new Set(['🟢','🔵','🟡','🟠','🔴','⚪'])
const families={M:24,S:27,G:13,P:12,C:16,E:14}
const expected=Object.entries(families).flatMap(([prefix,count])=>Array.from({length:count},(_,i)=>prefix+String(i+1).padStart(2,'0')))
const reference=/\b(?:[MSGPCE]\d{2}(?:\.\d{2})?|UN01(?:\.\d{2})?)\b/g
const id=/^(?:[MSGPCE]\d{2}(?:\.\d{2})?|UN01(?:\.\d{2})?)$/
const checkIds=(value,known,label)=>{
 for(const ref of value.match(reference)||[])assert.ok(known.has(ref),label+': referência inexistente '+ref)
}
export function validateRoadmap(roadmap,agents,audit){
 assert.match(roadmap,/^# Trilha90 — Roadmap oficial unificado/m)
 for(const heading of ['ESTAMOS AQUI','Parte A —','Parte B —','Histórico preservado'])assert.ok(roadmap.includes(heading),heading)
 const rows=new Map()
 for(const line of roadmap.split('\n')){
  if(!line.startsWith('|'))continue
  const fields=line.slice(1,-1).split('|').map(v=>v.trim())
  if(!id.test(fields[0]))continue
  assert.ok(!rows.has(fields[0]),'ID duplicado: '+fields[0])
  assert.ok(fields.every(Boolean),'Campo vazio: '+fields[0])
  rows.set(fields[0],fields)
 }
 const required=[...expected,'UN01',...Array.from({length:6},(_,i)=>'UN01.0'+(i+1)),...Array.from({length:8},(_,i)=>'P07.0'+(i+1))]
 for(const key of required)assert.ok(rows.has(key),'ID ausente: '+key)
 const known=new Set(rows.keys())
 const covered=new Set()
 for(const [key,fields] of rows){
  checkIds(fields.join(' '),known,key)
  if(/^(M|P|G|UN)/.test(key)){
   const index=key.startsWith('UN')?1:2
   assert.ok(states.has(fields[index]),'Estado inválido: '+key)
   assert.ok(fields.length>index+1,'Evidência ausente: '+key)
  }
  if(/^S\d{2}$/.test(key)){
   assert.equal(fields.length,6,key)
   for(const prefix of ['M','P','G'])assert.ok(fields.slice(2,5).some(v=>v.split(' ').some(x=>x.startsWith(prefix))),'Vínculo ausente: '+key+' '+prefix)
   for(const v of fields.slice(2,5))for(const x of v.split(' '))covered.add(x)
  }
  if(/^M\d{2}$/.test(key)){
   assert.equal(fields.length,7,key)
   assert.ok(fields[4].split(' ').every(x=>/^P\d{2}$/.test(x)&&known.has(x)),key)
  }
  if(/^P\d{2}$/.test(key)){
   assert.equal(fields.length,9,key)
   for(const [i,prefix] of [[7,'S'],[8,'G']])assert.ok(fields[i].split(' ').every(x=>x.startsWith(prefix)&&known.has(x)),key)
   assert.ok([...rows.values()].some(f=>/^M\d{2}$/.test(f[0])&&f[4].split(' ').includes(key)),'Pendência sem módulo: '+key)
  }
 }
 for(const key of expected.filter(v=>/^[MPG]/.test(v)))assert.ok(covered.has(key),'ID ausente da matriz de seções: '+key)
 const panel=roadmap.split('## Parte A')[0]
 for(const label of ['Missão ativa','Ponto preservado','Última atividade técnica concluída','Próxima atividade','Bloqueios','Último commit técnico validado','Estado do Actions','Homologação','Última atualização'])assert.ok(panel.includes(label),'Painel: '+label)
 checkIds(panel,known,'Painel')
 assert.ok([...known].some(key=>panel.includes(key)),'Atividade atual ausente')
 assert.match(panel,/\d{4}-\d{2}-\d{2} \d{2}:\d{2} -0300/,'Data de revisão ausente')
 assert.match(agents,/ROTEIRO\.md é a fonte oficial única/)
 assert.match(agents,/scripts\/check-roadmap\.mjs/)
 assert.match(audit,/ROTEIRO\.md\) é o único registro atual/)
 const original=audit.split('## Anexo — texto integral da missão prioritária original')[1]?.split('````text\n')[1]?.split('\n````')[0]
 assert.ok(original,'Anexo ausente')
 assert.equal([...original.matchAll(/^## \d+\./gm)].length,27,'Seções do original')
 const hash=createHash('sha256').update(original).digest('hex')
 const pinned=audit.match(/SHA-256 `([a-f0-9]{64})`/)?.[1]
 assert.equal(hash,pinned,'Texto original alterado ou referência de integridade inválida')
 return {counts:families,subactivities:8,unification:7,checkedRows:rows.size,originalSha256:hash,scope:'Estrutura, IDs, vínculos, painel e integridade do texto original. A veracidade de evidências exige revisão técnica.'}
}
export function checkRoadmap({selfTest=false}={}){
 const docs=['ROTEIRO.md','AGENTS.md','AUDITORIA.md'].map(p=>readFileSync(p,'utf8'))
 const result=validateRoadmap(...docs)
 if(selfTest){
  const rejects=[
   docs[0].replace(/^\| M24 .*\n/m,''),
   docs[0]+'\n'+docs[0].match(/^\| M01 .*$/m)[0],
   docs[0].replace(/^\| M01 .*$/m,line=>{const f=line.split('|');f[3]=' verde ';return f.join('|')}),
   docs[0].replace(/^\| M01 .*$/m,line=>{const f=line.split('|');f[5]=' P99 ';return f.join('|')}),
   docs[0].replace('ESTAMOS AQUI','sem painel'),
   docs[0].replace(/^\| S13 .*\n/m,'')
  ]
  for(const bad of rejects)assert.throws(()=>validateRoadmap(bad,docs[1],docs[2]))
  assert.throws(()=>validateRoadmap(docs[0],docs[1],docs[2].replace('Objetivo principal','Objetivo modificado')))
  result.negativeTests=rejects.length+1
 }
 mkdirSync('outputs',{recursive:true})
 writeFileSync('outputs/roadmap.audit.json',JSON.stringify(result,null,2)+'\n')
 console.log('Roadmap consistente:',JSON.stringify(result))
 return result
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)checkRoadmap({selfTest:process.argv.includes('--self-test')})
