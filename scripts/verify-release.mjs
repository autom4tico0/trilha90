// Restore in isolation. Check every tracked path and the distributable ZIPs, not just ZIP creation.
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {existsSync,mkdtempSync,readFileSync,readdirSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,relative} from 'node:path'
import {unzipSync} from 'fflate'

const backup='outputs/Trilha90-Backup.json'
const temp=mkdtempSync(join(tmpdir(),'trilha90-'))
const recovered=join(temp,'copy')
const read=(...parts)=>readFileSync(join(...parts))
function checkZip(name,dir,expected) {
 const entries=unzipSync(read('outputs','Trilha90-'+name+'.zip'))
 assert.deepEqual(Object.keys(entries).sort(),[...expected].sort(),name+' — arquivos ausentes ou extras')
 for(const path of expected) {
  assert.ok(read(recovered,dir,path).equals(entries[path]),name+' — conteúdo diferente em '+path)
 }
}
try {
 execFileSync(process.execPath,['scripts/restore.mjs',backup,recovered],{stdio:'inherit'})
 const source=join(recovered,'fonte')
 const paths=JSON.parse(read(source,'source-files.json'))
 const inventory=existsSync('.git')
  ? execFileSync('git',['ls-files','-z'],{encoding:'utf8'}).split('\0').filter(p=>p&&p!=='source-files.json')
  : JSON.parse(read('source-files.json'))
 assert.deepEqual([...paths].sort(),inventory.sort(),'Inventário da cópia incompleto')
 const files=readdirSync('dist/client/copia',{recursive:true,withFileTypes:true})
  .filter(file=>file.isFile()).map(file=>relative('dist/client/copia',join(file.parentPath,file.name)).replaceAll('\\','/'))
 const tracked=JSON.parse(read(backup))
 assert.deepEqual(tracked.files.map(f=>f.path).sort(),[...files].sort())
 assert.deepEqual(tracked.source.map(f=>f.path).sort(),[...paths,'source-files.json'].sort())
 for(const path of files)assert.ok(read('dist/client/copia',path).equals(read(recovered,'dist',path)),path)
 for(const path of paths) {
  const restored=read(source,path)
  if(path==='.openai/hosting.json'){
   const {d1,r2}=JSON.parse(read(path))
   assert.deepEqual(JSON.parse(restored),JSON.parse(JSON.stringify({d1,r2})))
  }else assert.ok(read(path).equals(restored),path)
 }
 checkZip('Fonte','fonte',[...paths,'source-files.json'])
 checkZip('Dist','dist',files)
 checkZip('Conteudo','fonte',paths.filter(p=>/^(app\/(questions\/|bank\.|papers\.|videos\.|catalog\.|lessons\.)|ROTEIRO\.md|RESTAURAR\.md)/.test(p)))
 console.log('Restauração e 3 ZIPs conferidos.',paths.length,'arquivos do projeto e',files.length,'da edição portátil.')
}finally{
 rmSync(temp,{recursive:true,force:true})
}
