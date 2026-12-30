// Parse the source used by this build. Generate evidence outside the backup to avoid self-reference.
import ts from 'typescript'
import postcss from 'postcss'
import {execFileSync} from 'node:child_process'
import {existsSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {dirname,join} from 'node:path'
import assert from 'node:assert/strict'
import {checkRoadmap} from './check-roadmap.mjs'
import {checkHarness} from './check-harness.mjs'
checkRoadmap({selfTest:true})
const harness=await checkHarness()
writeFileSync('outputs/harness.audit.json',JSON.stringify(harness,null,2)+'\n')
console.log('Orquestração:',harness)
const files=existsSync('.git')?execFileSync('git',['ls-files','-z'],{encoding:'utf8'}).split('\0').filter(Boolean):JSON.parse(readFileSync('source-files.json'))
const area=p=>/^(vendor|public\/(reader|fonts))\//.test(p)||p.includes('sites-vite-plugin.')?'terceiros':
 /^(package-lock.json|drizzle\/meta)/.test(p)?'gerado':/^app\/(questions|videos)/.test(p)?'acervo':
 /^components\/ui\//.test(p)?'componentes de base':/^(scripts|\.github|tests|examples)\//.test(p)?'ferramentas e testes':
 /^(app|lib|worker|pwa|drizzle)\//.test(p)?'aplicação':'configuração, recursos e documentação'
const findings=[
 [/^app\/(progress|validate-state|simulated)/,'D09','alta','Detectar versões regressivas, rascunhos mistos e formatos inválidos','tests/retomada.mjs'],
 [/^app\/(origin-filter|page|views|simulated)/,'D10','alta','Limitar também os atalhos à seleção explícita','tests/retomada.mjs e check:ui'],
 [/^app\/(engine|views)/,'D11','alta','Manter tópicos arquivados e recuperar o ID','check:ui 1366'],
 [/^(app\/views|scripts\/ui-audit)/,'D12','média','Restituir foco e verificar teclado','check:ui'],
 [/^scripts\/check-links/,'D13','média','Comparar a íntegra dos PDFs e incluir links condicionais','check:links'],
 [/^scripts\/restore/,'D14','média','Rejeitar colisões de caminhos antes de gravar','tests/retomada.mjs'],
 [/^app\/(api\/progresso|validate-state|page|progress)/,'D01','alta','Proteção contra corpo e estado inválidos','tests/pwa.mjs'],
 [/^app\/(origin-filter|simulated|views)/,'D02','média','Filtros e recuperação da escolha','tests/learning.mjs e check:ui'],
 [/^app\/lessons/,'D03','média','Contagem de erros em uma passagem','measure e tests/learning.mjs'],
 [/^package(-lock)?\.json/,'D04','crítica','Atualização da árvore e verificação de avisos','check:dependencies'],
 [/^app\/videos.json/,'D05','alta','Metadados verificados, reprodução e lacunas pendentes','check:links'],
 [/^(app\/.*css|scripts\/ui-audit)/,'D06','média','Movimento reduzido e testes de interface','check:ui'],
 [/^(app\/papers|app\/resources)/,'D07','média','Conferência de fontes e classificação do acesso','check:links']
]
const rows=[]
const legacy=new Set()
const ident=p=>/^app\//.test(p)?'tipagem, lint, testes e build':/^scripts\//.test(p)?'lint e validação de ferramenta':null
const pdfJs={
 'public/reader/pdf.min.mjs':'2221020ea508479dcc1221f36f2731656339230097c69ba1f78802832c0ad685',
 'public/reader/pdf.worker.min.mjs':'51a2fd1ea47f1a9b0814e65e0c336c739c54957795ee774e8f93cb81e8028dd1'
}
for(const path of files){
 const bytes=readFileSync(path),s=bytes.toString('utf8')
 const checks={}
 const sha256=createHash('sha256').update(bytes).digest('hex')
 let method='texto UTF-8, codificação e conteúdo não vazio'
 assert.ok(bytes.length,path)
 if(/\.png$/.test(path)){
  method='PNG, cabeçalho e dimensões'
  assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a')
  const size=bytes.readUInt32BE(16)
  assert.equal(size,bytes.readUInt32BE(20))
  if(/-\d+\.png/.test(path))assert.ok(path.endsWith('-'+size+'.png'))
 }else if(/\.ttf$/.test(path)){
  method='TTF, assinatura e tabelas'
  assert.ok(bytes.readUInt32BE(0)===65536&&bytes.readUInt16BE(4)>0)
 }else{
  assert.ok(Buffer.from(s).equals(bytes),path)
  if(/\.[cm]?[jt]sx?$/.test(path)){
   method='análise sintática TypeScript/JavaScript'
   const source=ts.createSourceFile(path,s,ts.ScriptTarget.Latest,false)
   const diagnostics=source.parseDiagnostics
   if(Object.hasOwn(pdfJs,path)){
    assert.equal(sha256,pdfJs[path],path)
    assert.ok(s.includes('5.6.205'))
    method+=' e versão e hash de referência de PDF.js'
   }else{
    method+=' e dependências declaradas, marcação dinâmica e execução de texto'
    checks.imports=source.statements.filter(ts.isImportDeclaration).map(st=>st.moduleSpecifier.text)
    checks.review=[...s.matchAll(/dangerouslySetInnerHTML|\.innerHTML\s*=|\beval\(|document\.write\(/g)].map(m=>m[0])
    if(/^app\//.test(path)){
     assert.deepEqual(checks.review,[],path)
     assert.ok(!checks.imports.some(v=>v.includes('/ui/chart')),path)
    }
   }
   assert.equal(diagnostics.length,0,path+' '+diagnostics[0]?.messageText)
  }else if(/\.(json|webmanifest)$/.test(path)){
   method='JSON'
   const v=path==='tsconfig.json'?ts.parseConfigFileTextToJson(path,s):{config:JSON.parse(s)}
   assert.ok(!v.error,path)
   if(path.startsWith('app/questions/')){
    method+=' e histórico de itens, IDs únicos e ordem de alternativas'
    for(const item of v.config){
     assert.ok(item.id&&item.topic&&item.prompt&&!legacy.has(item.id)&&item.options?.length===5&&
      Number.isInteger(item.answer)&&item.answer>=0&&item.answer<5,path)
     legacy.add(item.id)
    }
    checks.items=v.config.length
   }
   if(path==='drizzle/meta/0000_snapshot.json'){
    const cols=Object.values(v.config.tables.progress.columns)
    assert.deepEqual(cols.map(c=>[c.name,c.type,c.notNull,c.primaryKey]),[
     ['owner','text',true,true],['data','text',true,false],['version','integer',true,false]])
    method+=' e esquema da linha de progresso'
   }
   if(path==='app/videos.json'){
    method+=' e referência única do vídeo com canal, data e tópico'
    assert.equal(new Set(v.config.map(c=>c.id)).size,v.config.length)
    assert.ok(v.config.every(c=>c.channel&&c.title&&c.topic&&c.checked&&/^[\w-]{11}$/.test(c.id)))
    checks.items=v.config.length
   }
   if(path==='package-lock.json'){
    method+=' e integridade de pacotes remotos'
    for(const dep of Object.values(v.config.packages))if(dep.resolved?.startsWith('https://'))assert.ok(dep.integrity,dep.resolved)
   }
  }else if(path.endsWith('.css')){
   method='análise sintática PostCSS'
   postcss.parse(s,{from:path})
  }else if(path.endsWith('.sh')&&process.platform!=='win32'){
   method='bash -n'
   execFileSync('bash',['-n',path])
  }else if(path.endsWith('.md')){
   method+=' e referências locais'
   for(const [,link] of s.matchAll(/\]\(([^)#\s]+)\)/g))if(!link.includes(':'))assert.ok(existsSync(join(dirname(path),link)),path+' '+link)
  }else if(path.endsWith('.svg')||path.endsWith('.html')){
   method='estrutura de marcação e ausência de manipuladores inline'
   assert.ok(/<(svg|html)\b/i.test(s)&&!/<[^>]+\son[a-z]+\s*=/i.test(s),path)
  }else if(path.endsWith('.sql')){
   method='estrutura da migração inicial de progresso'
   assert.match(s,/CREATE TABLE [^ ]*progress[^ ]* \([^;]*owner[^;]*PRIMARY KEY[^;]*version/i)
  }else if(path.endsWith('qualidade.yml')){
   method='permissões e fixação das ações'
   assert.match(s,/contents: read/)
   assert.match(s,/persist-credentials: false/)
   assert.doesNotMatch(s,/pull_request_target|permissions:\s*write-all|secrets\./)
   for(const [,ref] of s.matchAll(/uses: (\S+)/g))assert.match(ref,/@[0-9a-f]{40}$/)
  }
 }
 const found=findings.filter(([regex])=>regex.test(path)).map(([,id,severity,action,test])=>({id,severity,action,test}))
 rows.push({path,category:area(path),method,status:'controle indicado aprovado',bytes:bytes.length,sha256,checks,test:ident(path)||'npm run inventory',evidence:'outputs/inventory.audit.json • '+path,findings:found,limit:'Escopo do método indicado. Ver AUDITORIA.md para evidências e limites de revisão funcional.'})
}
assert.equal(legacy.size,300)
mkdirSync('outputs',{recursive:true})
const counts=Object.fromEntries([...new Set(rows.map(r=>r.category))].map(c=>[c,rows.filter(r=>r.category===c).length]))
writeFileSync('outputs/inventory.audit.json',JSON.stringify({counts,files:rows},null,2))
console.log(rows.length,'arquivos analisados',counts)
