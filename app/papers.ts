import {catalogs,names,type Topic} from './catalog'
import type {Exercise} from './bank'

// Reference index only. The student reads the actual text and alternatives in the original PDF.
export const appealUrl='https://noticias.sorocaba.sp.gov.br/wp-content/uploads/2022/06/noticias.sorocaba.sp.gov.br-3006-14-de-junho-de-2022-edital-de-divulgacao-analise-de-recurso-e-classificacao-previa-concurso-publico-01-2022-1.pdf'
export const keyUrl='https://arquivos.qconcursos.com/prova/arquivo_gabarito/89657/vunesp-2022-prefeitura-de-sorocaba-sp-analista-de-sistemas-i-gabarito.pdf'
export const paperInfo:Record<string,{number:string,file:string,key:string,general:number,pages:number[],topics:string}>={
 ti:{number:'007',file:'89657/vunesp-2022-prefeitura-de-sorocaba-sp-analista-de-sistemas-i-prova.pdf',
 key:'DDBEEACBACEDCECBBDBAEBCDADABCDDEABBACCEDECEABEBADC',general:25,
 pages:[0,0,4,7,10,14,18,20,25,31,38,45,50],
 topics:'p1 p3 p9 p7 p14 p11 p1 p1 p3 p8 m12 m8 m8 mathGeo m11 mathEq m13 m10 mathCount m14 m5 m6 m4 m1 m2 a3 a7 g5 b4 b4 b4 b5 b7 b10 l2 l3 l4 l1 s1 o1 o3 o4 o4 d2 d5 r2 r6 i2 i5 i6'},
 tel:{number:'006',file:'89655/vunesp-2022-prefeitura-de-sorocaba-sp-telefonista-atendente-prova.pdf',
 key:'ACEDCABEEDCDBCBBDAECACBDEADCEBDCAEBEBCAEADBECEADBC',general:30,
 pages:[0,3,8,12,19,23,27,29,34,42,50],
 topics:'p1 p10 p7 p1 p1 p3 p7 p8 p11 p1 p5 p15 p7 p3 p6 m7 m9 m7 m9 m7 m8 m10 m12 m10 m5 m10 mathEq m14 mathGeo mathVol c5 t1 t3 t5 c3 t6 t6 t5 c2 c2 c2 t1 t5 t4 t2 t4 t7 t7 c5 c5'},
 aud:{number:'010',file:'89656/vunesp-2022-prefeitura-de-sorocaba-sp-auditor-fiscal-de-tributos-municipais-prova.pdf',
 key:'DDBEEACBACEDCECBBDBADECBADCEBCACEABDEBCDCAEBABECBC',general:25,
 pages:[0,4,7,10,14,18,20,22,25,28,33,38,42,46,50],
 topics:'p1 p3 p9 p7 p14 p11 p1 p1 p3 p8 m12 m8 m8 mathGeo m11 mathEq m13 m10 mathCount m14 inf1 inf2 inf3 inf4 inf5 y1 x4 y2 y6 y4 y3 x1 x3 x3 j6 j1 j2 j4 j4 j7 j8 j13 z6 budget k1 k2 k5 k4 k2 k1'}
}
const extra:Record<string,string>={mathGeo:'Geometria plana',mathVol:'Volume de prismas',mathCount:'Contagem',mathEq:'Equações e sistemas',inf1:'Windows 10',inf2:'Word 2016',inf3:'Excel 2016',inf4:'PowerPoint 2016',inf5:'Google Chrome',budget:'Unidade orçamentária'}
export function topicFor(id:string,topics:Topic[]):Topic{
 return topics.find(t=>t.id===id)??{id,title:extra[id]||'Tema da prova anterior',area:'Fora do plano atual',guide:'Consulte o caderno original.',weight:1}
}
export type Source={job:string,n:number,page:number,book:string,url:string,key:string}
export const papers:Record<string,Exercise[]>=Object.fromEntries(Object.entries(paperInfo).map(([job,spec])=>{
 const topics=spec.topics.split(' ')
 if(topics.length!==50||!/^[ABCDE]{50}$/.test(spec.key)||topics.some(id=>!extra[id]&&!catalogs[job].some(t=>t.id===id)))throw Error('Índice de prova inválido')
 const rows=topics.map((topic,i)=>{
  const n=i+1,page=1+spec.pages.findIndex(last=>n<=last)
  const source={job,n,page,book:spec.number,url:'https://arquivos.qconcursos.com/prova/arquivo_prova/'+spec.file+'#page='+page,key:keyUrl+'#page='+(job==='aud'?3:2)}
  return {id:'PMSO2102-'+spec.number+'-'+n,topic,source,prompt:'Questão '+n+' · '+names[job],options:['A','B','C','D','E'],answer:'ABCDE'.indexOf(spec.key[i]),explain:'Gabarito da Vunesp · Edital 01/2022. Consulte o caderno original e a análise dos recursos.'}
 })
 return [job,rows]
}))
