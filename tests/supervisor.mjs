import {test} from 'node:test'
import assert from 'node:assert/strict'
import {supervisor} from '../harness/supervisor.mjs'

const snapshot={capabilities:[{id:'test-model',kind:'model',source:'fixture',roles:['AG03'],available:true,competence:'high',levels:['high']}],
  tasks:[{id:'OR01',role:'AG03',objective:'Verificar controles'}],policy:{allowDelegation:true,slots:1}}
const fixture={route:()=>({from:'root',to:'worker',fromRole:'AG01',type:'descendente',reason:'especialidade',tool:'runtime'}),
  write:()=>{},dispatch:async()=>({agent:'worker',result:async()=>({})}),
  validate:async()=>({passed:true,evidenceRef:'teste',reviewer:'revisor'})}
test('execução técnica sintética pode passar sem confirmar modelo e sem liberar redução',async()=>{
  const host=supervisor(fixture)
  const {results:[result],report}=await host.run(snapshot)
  assert.equal(result.status,'validated')
  assert.equal(result.event.confirmation,'unknown')
  assert.equal(report.canRecommendLowerModel,false)
  assert.equal(report.attempts,1)
  assert.equal(report.models,0)
  assert.equal(report.efforts,0)
  assert.equal(report.byState.unknown,1)
  assert.equal(host.latest().length,1)
})
test('aprovação crítica exige revisão independente e prova de execução',async()=>{
  const host=supervisor(fixture)
  const {results:[result]}=await host.run({...snapshot,tasks:[{...snapshot.tasks[0],risk:'critical'}]})
  assert.equal(result.status,'pending-review')
  assert.equal(result.event.confirmation,'unknown')
})
test('sem ponte, sem autorização e com falha no provedor não há escalonamento confirmado',async()=>{
  for(const [options,reason] of [[{dispatch:undefined},'no-native-bridge'],[{dispatch:async()=>{throw Error()}}],[
    {dispatch:async()=>({agent:'outro'})},'agent-mismatch']]){
    const result=(await supervisor({...fixture,...options}).run(snapshot)).results[0]
    assert.equal(result.status,'blocked')
    assert.equal(result.reason,reason)
    if(result.event)assert.equal(result.event.confirmation,'rejected')
  }
  const result=await supervisor(fixture).run({...snapshot,policy:{slots:1}})
  assert.equal(result.results[0].reason,'delegation-unauthorized')
  assert.equal(result.report.attempts,0)
})
test('paralelismo controlado, falha isolada, fechamento e proteção de rodada',async()=>{
  let closed=0,started=0,release
  const wait=new Promise(resolve=>{release=resolve})
  const host=supervisor({...fixture,route:id=>({...fixture.route(),to:id}),
    dispatch:async({agent})=>({agent,result:async()=>{started++;await wait;if(agent==='b')throw Error()},
      close:async()=>{closed++}})})
  const round=host.run({...snapshot,policy:{allowDelegation:true,slots:2},
    tasks:['a','b'].map(id=>({...snapshot.tasks[0],id}))})
  await assert.rejects(host.run(snapshot))
  await new Promise(resolve=>setImmediate(resolve))
  assert.equal(started,2)
  release()
  const {results,report}=await round
  assert.equal(closed,2)
  assert.deepEqual(results.map(r=>r.status),['validated','failed'])
  assert.equal(report.byState.confirmed,0)
})
test('revisor incompatível é bloqueado antes de receber qualquer contexto',async()=>{
  let count=0
  const host=supervisor({...fixture,dispatch:async()=>{count++}})
  const result=await host.run({...snapshot,capabilities:[{...snapshot.capabilities[0],actorId:'another'}],
    tasks:[...snapshot.tasks,{...snapshot.tasks[0],id:'review',reviewOf:'OR01'}],
    state:{completed:[{taskId:'OR01',evidenceRef:'review-required',actorId:'worker'}]}})
  assert.equal(result.results[1].reason,'agent-mismatch')
  assert.equal(count,0)
})
test('uma contagem do calendário não satisfaz a referência obrigatória à seção 21.1',async()=>{
  const {checkPolicy}=await import('../scripts/check-harness.mjs')
  assert.throws(()=>checkPolicy('OR01 · 21.183 distribuições'))
  assert.throws(()=>checkPolicy('OR01 · seção 21.10'))
  assert.throws(()=>checkPolicy('OR010 · seção 21.1'))
  checkPolicy('OR01 · Seção 21.1.')
})
