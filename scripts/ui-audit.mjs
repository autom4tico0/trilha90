// CI test runner for the actual portable bundle. All requests stay inside an isolated test context.
import {chromium,firefox,webkit} from 'playwright'
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {extname} from 'node:path'
const require=createRequire(import.meta.url)
const root='dist/client/copia/'
const paths=new Set(JSON.parse(readFileSync(root+'trilha90-manifest.json')).map(f=>f.path))
paths.add('trilha90-manifest.json')
const types={'.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.html':'text/html','.ttf':'font/ttf','.png':'image/png','.json':'application/json'}
const url='https://trilha.test/'
const results=[]
const annotate=(kind,s)=>console.log('::'+kind+'::'+s.replaceAll('%','%25').replaceAll('\r','%0D').replaceAll('\n','%0A'))
const engines={chromium,firefox,webkit}
const names=process.argv.slice(2)
const runs=names.length?names:Object.keys(engines)
const axe=require.resolve('axe-core/axe.min.js')
async function exercise(engine,width,page,info){
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.setDefaultTimeout(8500)
 await page.route('**/*',route=>{
  const u=new URL(route.request().url()),file=u.pathname.slice(1)||'index.html'
  if(u.origin+'/'!==url||!paths.has(file))return route.abort()
  return route.fulfill({path:root+file,contentType:types[extname(file)]||'application/octet-stream'})
 })
 const button=name=>page.getByRole('button',{name,exact:true})
 async function menu(name){
  if(await button('Abrir menu').isVisible())await button('Abrir menu').click()
  await button(name).click()
 }
 async function inspect(screen){
  await page.evaluate(()=>document.fonts.ready.then(()=>true))
  const extra=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
  if(extra>1)throw Error(screen+' ultrapassou a largura em '+extra+'px')
  if(engine!=='chromium')return
  if(!await page.evaluate(()=>!!window.axe))await page.addScriptTag({path:axe})
  const issues=await page.evaluate(async()=>{
   const report=await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})
   return report.violations.map(v=>({id:v.id,impact:v.impact,count:v.nodes.length,examples:v.nodes.slice(0,4).map(n=>[n.target,n.failureSummary])}))
  })
  info.screens.push({screen,issues})
  for(const issue of issues)annotate(['serious','critical'].includes(issue.impact)?'error':'warning',width+' '+screen+' '+JSON.stringify(issue).slice(0,1900))
 }
 await page.goto(url)
 await button('Ajustar horários').waitFor()
 info.readyMs=Math.round(await page.evaluate(()=>performance.now()))
 await inspect('painel')
 await button('Ajustar horários').click()
 await button('20h').click()
 await button('Salvar alterações').click()
 await page.reload()
 await page.locator('.goalMeter').getByText(/de 20h/).waitFor()
 await menu('Questões')
 await button('FCC').click()
 await page.getByText(/Nenhuma prova verificada da FCC/).waitFor()
 assert.equal(await page.locator('.questionRow').count(),0)
 await menu('Simulados')
 assert.equal(await button('Iniciar prova anterior').count(),0)
 await button('Vunesp').click()
 await button('Iniciar prova anterior').waitFor()
 await menu('Questões')
 await inspect('questoes')
 await page.locator('.questionRow').first().click()
 await button('A').click()
 await button('Confirmar resposta').click()
 await button('Ver aula aqui').waitFor()
 assert.equal(await page.locator('iframe').count(),0)
 await inspect('correcao')
 await button('Encerrar').click()
 await menu('Simulados')
 await button('Iniciar prova anterior').click()
 await button('A').click()
 await button('Pausar').click()
 await button('Retomar simulado').waitFor()
 assert.equal(await button('Ver aula aqui').count(),0)
 await page.reload()
 await button('Ajustar horários').waitFor()
 await menu('Simulados')
 await button('Retomar simulado').click()
 assert.equal(await button('A').getAttribute('aria-pressed'),'true')
 assert.equal(await button('Ver aula aqui').count(),0)
 await inspect('simulado')
 await button('Finalizar simulado').click()
 await button('Entregar e corrigir').click()
 await page.getByRole('heading',{name:/Resultado do simulado/}).waitFor()
 await page.locator('.recovery summary').first().click()
 await button('Ver aula aqui').first().waitFor()
 assert.deepEqual(errors,[])
 info.functional=true
}
mkdirSync('outputs',{recursive:true})
for(const name of runs){
 const browser=await engines[name].launch()
 try{
  for(const width of [1366,820,390]){
   const info={name,version:browser.version(),width,screens:[],functional:false}
   results.push(info)
   const page=await browser.newPage({viewport:{width,height:850},locale:'pt-BR',reducedMotion:'reduce'})
   try{await exercise(name,width,page,info)}
   catch(e){info.error=e.message.slice(0,900);annotate('error',name+' '+width+' '+info.error)}
   finally{await page.close()}
   annotate('notice',[name,info.version,width,'functional',info.functional,'ms',info.readyMs,'axe',info.screens.length].join(' '))
   writeFileSync('outputs/ui-'+name+'.audit.json',JSON.stringify(results.filter(r=>r.name===name),null,2))
  }
 }finally{await browser.close()}
}
assert.ok(results.every(t=>t.functional),'Falha funcional ou de responsividade')
assert.ok(results.every(t=>t.screens.every(s=>!s.issues.some(v=>['critical','serious'].includes(v.impact)))),'Pendência séria ou crítica de acessibilidade')
