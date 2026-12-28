import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {readFileSync,writeFileSync,mkdirSync,existsSync,lstatSync} from 'node:fs'
import {join} from 'node:path'
import {zipSync} from 'fflate'
const portable='dist/client/copia',out='outputs'
const sha=b=>createHash('sha256').update(b).digest('hex')
const manifest='trilha90-manifest.json'
const safe=p=>/^[a-zA-Z0-9._@()+/ -]+$/.test(p)&&p.split('/').every(c=>!!c&&!['.','..','.git','node_modules','.wrangler','.sites-runtime','outputs'].includes(c)&&!/^\.(env|dev\.vars)/i.test(c))&&!/\.(pem|key|sqlite|db|log|zip|tar)$/i.test(p)
const entry=(root,path)=>{
 if(!safe(path)||!lstatSync(join(root,path)).isFile())throw Error('Caminho recusado '+path)
 let b=readFileSync(join(root,path))
 if(path==='.openai/hosting.json'){
  const {d1,r2}=JSON.parse(b)
  b=Buffer.from(JSON.stringify({d1,r2},null,2)+'\n')
 }
 if(/_authToken\s*=|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|github_pat_[\w]{30,}|ghp_\w{30,}|appgprj_\w{20,}/.test(b.toString()))throw Error('Conteúdo sensível em '+path)
 const encoding=Buffer.from(b.toString()).equals(b)?'utf-8':'base64'
 return {path,encoding,...(path.endsWith('.sh')?{executable:true}:{}),sha256:sha(b),content:b.toString(encoding)}
}
const paths=existsSync('.git')?execFileSync('git',['ls-files','-z'],{encoding:'utf8'}).split('\0').filter(p=>p&&p!=='source-files.json'):JSON.parse(readFileSync('source-files.json'))
const source=paths.map(path=>entry('.',path))
const listing=JSON.parse(readFileSync(join(portable,manifest)))
const files=listing.map(({path,sha256})=>{
 const file=entry(portable,path)
 if(file.sha256!==sha256)throw Error('Recompile a cópia antes de exportar '+path)
 return file
})
files.push(entry(portable,manifest))
const meta=Buffer.from(JSON.stringify(paths,null,2))
source.push({path:'source-files.json',encoding:'utf-8',content:meta.toString(),sha256:sha(meta)})
const zip=(name,items)=>writeFileSync(join(out,name+'.zip'),zipSync(Object.fromEntries(items.map(f=>[f.path,[new Uint8Array(Buffer.from(f.content,f.encoding)),{os:3,attrs:(f.executable?0o100755:0o100644)<<16}]])),{level:6}))
mkdirSync(out,{recursive:true})
zip('Trilha90-Fonte',source)
zip('Trilha90-Dist',files)
zip('Trilha90-Conteudo',source.filter(f=>/^(app\/(questions\/|bank\.|papers\.|videos\.|catalog\.|lessons\.)|ROTEIRO\.md|RESTAURAR\.md)/.test(f.path)))
writeFileSync(join(out,'Trilha90-Backup.json'),JSON.stringify({format:'Trilha90-1',files,source,tools:source.filter(f=>f.path.startsWith('tools/'))}))
console.log(source.length,'arquivos-fonte e',files.length,'arquivos portáteis conferidos.')
