// Comando sem rede. Não executa comandos recebidos em JSON.
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {createInterface} from 'node:readline'
import {execFileSync} from 'node:child_process'
import {pathToFileURL} from 'node:url'
import {plan,roles} from '../harness/routing.mjs'
import {monitor,display} from '../harness/events.mjs'
import {supervisor} from '../harness/supervisor.mjs'

export function checkPolicy(doc){
  assert.match(doc,/\bOR01\b/u,'OR01 ausente')
  assert.match(doc,/\bseção 21\.1\b/iu,'Seção 21.1 ausente')
}

export async function checkHarness(){
  const skill='.agents/skills/trilha90-orquestrar/SKILL.md'
  const docs=['AGENTS.md','ROTEIRO.md','AUDITORIA.md',skill].map(path=>readFileSync(path,'utf8'))
  for(const doc of docs)checkPolicy(doc)
  assert.match(docs[3],/^---\nname: trilha90-orquestrar\ndescription: .+\n---/)
  const tracked=existsSync('.git')?execFileSync('git',['ls-files','-z'],{encoding:'utf8'}).split('\0'):
    JSON.parse(readFileSync('source-files.json'))
  assert.ok(tracked.includes(skill) && !tracked.some(f=>f.startsWith('.trilha90-events/')))
  assert.equal(Object.keys(roles).length,14)
  const files=['harness/events.mjs','harness/routing.mjs','harness/supervisor.mjs','tests/events.mjs','tests/routing.mjs','tests/supervisor.mjs']
  const host=supervisor({runCheck:key=>{
    assert.equal(key,'tracked')
    return {passed:files.every(f=>tracked.includes(f) && existsSync(f)),ref:'source-inventory'}
  }})
  const check=await host.run({capabilities:[{id:'tracked',kind:'tool',roles:['AG08'],available:true,source:'git-or-restore'}],
    tasks:[{id:'OR01',role:'AG08',objective:'Verificar artefatos rastreados',deterministic:true}]})
  assert.equal(check.results[0].status,'validated')
  assert.equal(check.report.canRecommendLowerModel,false)
  return {roles:Object.keys(roles).length,files:files.length,scope:'Vínculos, inventário e execução determinística. Sem comprovação de modelo.'}
}

async function main(){
  const mode=process.argv[2]??'check'
  if(mode==='check')return console.log(JSON.stringify(await checkHarness()))
  if(mode==='roles')return console.log(JSON.stringify(roles,null,2))
  assert.ok(['plan','observe'].includes(mode),'Use check, roles, plan ou observe')
  const events=monitor({onChange:e=>console.error(display(e))})
  const ids=new Map()
  for await(const line of createInterface({input:process.stdin,crlfDelay:Infinity})){
    if(!line.trim())continue
    assert.ok(line.length<=65536,'Entrada extensa')
    const data=JSON.parse(line)
    if(mode==='plan'){console.log(JSON.stringify(plan(data)));continue}
    const {key,phase,details}=data
    assert.match(key,/^[a-z0-9_.-]{1,48}$/i)
    if(phase==='requested'){
      assert.ok(!ids.has(key),'Tentativa repetida')
      const event=events.request(details)
      ids.set(key,event.eventId)
      console.log(JSON.stringify(event))
    }else console.log(JSON.stringify(await events.advance(ids.get(key),phase,details)))
  }
  if(mode==='observe'){
    console.log(JSON.stringify(events.report()))
    if(events.latest().some(e=>!e.result))process.exitCode=2
  }
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  main().catch(()=>{console.error('Entrada ou controle inválido. Revise o formato, o inventário e a transição.');process.exitCode=1})
}
