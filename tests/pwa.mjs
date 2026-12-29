// Run after npm run build. All account data and the D1 database are ephemeral.
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'
import { Miniflare, convertV4MiniflareOptions } from 'miniflare'
import { fresh } from '../app/engine.ts'
import { names, PREF } from '../app/catalog.ts'
import { createProgress, allowOffline, progressKey } from '../app/progress.ts'
import { startExam } from '../app/simulations.ts'

const origin = 'https://trilha.test'
const initial = () => ({ active:'ti', user:'Teste', plans:Object.entries(names).map(([id,name])=>fresh(name,PREF,id)),shared:[] })
const asset = path => readFileSync('dist/client'+path)

test('installable manifest, offline navigation and static-only cache', async () => {
  const manifest = JSON.parse(asset('/manifest.webmanifest'))
  assert.equal(manifest.start_url, '/')
  assert.equal(manifest.display, 'standalone')
  assert.equal(manifest.lang, 'pt-BR')
  const icons = manifest.icons.concat({src:'/icons/apple-touch-icon.png',sizes:'180x180'})
  for (const icon of icons) {
    const png = asset(icon.src)
    assert.equal(png.readUInt32BE(16)+'x'+png.readUInt32BE(20),icon.sizes)
  }
  const handlers = {}, files = new Map(), removed = []
  const cache = {put:(path,response)=>files.set(path,response),match:path=>files.get(path)}
  const caches = { open:async()=>cache, keys:async()=>['external','trilha90-static-old'],delete:key=>removed.push(key) }
  const self = {location:{origin}, clients:{claim(){}}, addEventListener:(name,fn)=>handlers[name]=fn}
  let online = true
  async function fetch(path) {
    if (!online) throw Error('offline')
    if (typeof path !== 'string') return new Response('Login', {status:401})
    assert.match(path,/^\/(offline\/assets\/|icons\/|fonts\/|trilha\.svg$|favicon\.svg$)/)
    return new Response(asset(path))
  }
  const dispatch = (name, request) => {
    let promise
    handlers[name]({request, waitUntil:p=>{promise=p},respondWith:p=>{promise=p}})
    return promise
  }
  const get = (path, mode='navigate',method='GET') => dispatch('fetch',{url:new URL(path,origin).href,method,mode})
  runInNewContext(asset('/sw.js').toString(),{self,caches,fetch,Response,URL})
  await dispatch('install')
  await dispatch('activate')
  assert.deepEqual(removed,['trilha90-static-old'])
  assert.equal((await get('/')).status,401)
  online = false
  for(const path of ['/api/progresso','/signin-with-chatgpt','/signout-with-chatgpt','/callback','/?code=1','https://example.org/']) {
    assert.equal(get(path),undefined)
    assert.equal(get(path,'cors'),undefined)
  }
  assert.equal(get('/api/progresso','cors','POST'),undefined)
  const html = await (await get('/')).text()
  assert.match(html, /<div id="root">/)
  assert.doesNotMatch(html,/userId|userName|@|account|trilha90\.v1/)
  for (const [,path] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const result = await get(path,'cors')
    assert.ok(result?.ok,path)
    const content = await result.text()
    if (path.endsWith('.css')) {
      for (const [,url] of content.matchAll(/url\((\/[^)]+)\)/g)) assert.ok(files.has(url),url)
    }
    if (path.endsWith('.js')) {
      for(const name of Object.values(names)) assert.ok(content.includes(name),name)
      assert.ok(content.includes('Simulados'))
    }
  }
})

test('production Worker, D1 and restart of offline exam with existing v1 data', async t => {
  const modules = ['index.js',...readdirSync('dist/server',{recursive:true}).filter(f=>f.endsWith('.js')&&f!=='index.js')]
  const mf = new Miniflare(convertV4MiniflareOptions({
    modules:modules.map(f=>({type:'ESModule',path:resolve('dist/server',f)})),
    modulesRoot:resolve('dist/server'), compatibilityDate:'2026-05-15', compatibilityFlags:['nodejs_compat'],
    d1Databases:['DB'], cf:false
  }))
  t.after(()=>mf.dispose())
  const db = await mf.getD1Database('DB')
  await db.prepare(readFileSync('drizzle/0000_short_clint_barton.sql','utf8')).run()
  const root = await (await mf.dispatchFetch(origin+'/')).text()
  assert.match(root, /rel="manifest" href="\/manifest.webmanifest" crossorigin="use-credentials"/)
  assert.match(root, /rel="apple-touch-icon" href="\/icons\/apple-touch-icon.png"/)
  assert.match(root, /name="theme-color"/)
  const api = '/api/progresso'
  assert.equal((await mf.dispatchFetch(origin+api)).status,401)
  let owner = 'first', online = true
  const request = (path, opts={}) => mf.dispatchFetch(origin+path, {
    method:opts.method || 'GET', body:opts.body,
    headers:{...opts.headers,'oai-authenticated-user-id':owner,'oai-authenticated-user-email':owner+'@example.org'}
  })
  const read = async() => {
    const res = await request(api)
    assert.equal(res.status,200)
    assert.match(res.headers.get('Cache-Control'),/private, no-store/)
    return res.json()
  }
  const post = body => request(api,{method:'POST',headers:{'content-type':'application/json','x-trilha':'app'},body:JSON.stringify(body)})
  const v1 = initial()
  v1.plans[0].attempts.push({id:'old',topic:'p1',day:'2026-12-26',ok:1,n:2,note:'revisar'})
  assert.equal((await post({version:0,data:v1})).status,200)
  assert.equal((await read()).version,1)
  const store = new Map()
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{
    getItem:k=>store.get(k)??null, setItem:(k,v)=>store.set(k,v), removeItem:k=>store.delete(k)
  }})
  Object.defineProperty(navigator,'onLine',{get:()=>online,configurable:true})
  t.mock.method(globalThis,'fetch',async(path,opts)=>{
    assert.equal(path,api)
    if(!online) throw Error('offline')
    return request(path,opts)
  })
  let value, status
  const open = async () => {
    const controller=createProgress(initial(),(v,s)=>{value=v;status=s})
    await controller.load()
    return controller
  }
  const copy=()=>JSON.parse(store.get(progressKey))
  store.set(progressKey,JSON.stringify({data:v1,version:1,dirty:false}))
  let client=await open()
  assert.equal(status,'saved')
  assert.deepEqual(value,v1)
  assert.equal((await read()).version,1)
  client.dispose()
  online=false
  client=await open()
  assert.equal(status,'locked')
  online=true
  await client.retry()
  assert.equal(allowOffline(true),true)
  client.disconnected()
  online=false
  client.write(v=>({...v,plans:v.plans.map(p=>p.id==='ti'?startExam(p,500):p)}))
  assert.equal(status,'offline')
  const ids=value.plans[0].draft.ids
  assert.equal(ids.length,50)
  assert.equal(copy().dirty,true)
  client.dispose()
  client=await open()
  assert.equal(status,'offline')
  assert.deepEqual(value.plans[0].draft.ids,ids)
  client.write(v=>({...v,user:'Conta teste'}))
  online=true
  await client.retry()
  assert.equal(status,'saved')
  assert.equal(copy().dirty,false)
  const synced=await read()
  assert.equal(synced.version,2)
  assert.deepEqual(synced.data.plans[0].attempts,v1.plans[0].attempts)
  assert.equal(synced.data.user,'Conta teste')
  assert.deepEqual(synced.data.plans[0].draft.ids,ids)
  // A second device advances D1 while this device is offline.
  online=false
  client.write(v=>({...v,user:'Alteração local'}))
  online=true
  assert.equal((await post({...synced, data:{...synced.data,user:'Outro aparelho'}})).status,200)
  await client.retry()
  assert.equal(status,'conflict')
  client.write(v=>({...v,user:'Rascunho'}))
  assert.equal(copy().version,2)
  assert.equal(copy().dirty,true)
  client.dispose()
  client=await open()
  assert.equal(status,'conflict')
  assert.equal(value.user,'Rascunho')
  assert.equal((await read()).data.user,'Outro aparelho')
  client.dispose()
  owner='second'
  client=await open()
  assert.equal(status,'otherAccount')
  assert.equal(copy().data.user,'Rascunho')
  assert.equal((await post({...synced,version:0})).status,409)
  assert.equal((await read()).data,null)
  assert.equal(allowOffline(false),true)
  // A race on a separate temporary account must never commit both copies.
  owner='race'
  const responses=await Promise.all([post({version:0,data:v1}),post({version:0,data:v1})])
  assert.deepEqual(responses.map(r=>r.status).sort(),[200,409])
  const raw=(body,headers={})=>request(api,{method:'POST',headers:{'content-type':'application/json','x-trilha':'app',...headers},body})
  assert.equal((await raw('null')).status,400)
  assert.equal((await raw('{')).status,400)
  assert.equal((await raw('{}',{'sec-fetch-site':'cross-site'})).status,403)
  assert.equal((await raw('{}',{'content-type':'application/json-extra'})).status,403)
  assert.equal((await raw(' '.repeat(1800001))).status,413)
  assert.equal((await post({version:1,data:{plans:[{}]}})).status,400)
  for(const change of [{notes:{a:{}}},{days:[10]},{videos:{video:null}}]){
   const invalid=initial()
   Object.assign(invalid.plans[0],change)
   assert.equal((await post({version:1,data:invalid})).status,400)
  }
  assert.equal((await post({version:1,data:{...initial(),shared:[null]}})).status,400)
  assert.equal((await read()).version,1)
})

test('reconnect handles a lost acknowledgement and updates from another device without duplicate posts', async t => {
  const store=new Map()
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{
    getItem:k=>store.get(k)??null, setItem:(k,v)=>store.set(k,v), removeItem:k=>store.delete(k)
  }})
  Object.defineProperty(navigator,'onLine',{get:()=>true,configurable:true})
  let remote={data:initial(),version:5,account:'test-only'}
  let posts=0
  t.mock.method(globalThis,'fetch',async(path,opts)=>{
    if(opts.method==='POST') {
      posts++
      remote={...JSON.parse(opts.body),version:6}
      throw Error('Connection lost after commit')
    }
    return Response.json(remote)
  })
  let value, status
  const client=createProgress(initial(),(v,s)=>{value=v;status=s})
  await client.load()
  client.write(v=>({...v,user:'Offline'}))
  await new Promise(resolve=>setImmediate(resolve))
  assert.equal(status,'error')
  assert.equal(JSON.parse(store.get(progressKey)).dirty,true)
  await client.retry()
  assert.equal(status,'saved')
  assert.equal(posts,1)
  assert.equal(JSON.parse(store.get(progressKey)).dirty,false)
  client.disconnected()
  remote={...remote,version:7,data:{...initial(),active:'tel'}}
  await client.retry()
  assert.equal(value.active,'tel')
  assert.equal(posts,1)
  assert.equal(JSON.parse(store.get(progressKey)).version,7)
})

test('Uma cópia local ilegível permanece intacta até a recuperação',async()=>{
 for(const raw of ['{',JSON.stringify({data:{plans:[{}]}})]){
  let writes=0,status
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:()=>raw,setItem:()=>{writes++}}})
  const client=createProgress(initial(),(_,s)=>{status=s})
  await client.load()
  client.write(v=>v)
  assert.equal(status,'damaged')
  assert.equal(writes,0)
  client.dispose()
 }
})
