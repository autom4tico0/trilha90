import type { Topic } from './catalog'
const slugs:Record<string,string>={
  "p": "letras-portugues",
  "m": "matematica-raciocinio-logico",
  "b": "tecnologia-da-informacao-banco-de-dados",
  "f": "tecnologia-da-informacao-nocoes-de-informatica",
  "k": "ciencias-contabeis-contabilidade-geral",
  "h": "ciencias-contabeis-auditoria/auditoria",
  "a": "tecnologia-da-informacao-engenharia-de-software",
  "g": "administracao-gerencia-de-projetos",
  "v": "tecnologia-da-informacao-governanca-de-ti",
  "l": "tecnologia-da-informacao-programacao",
  "s": "tecnologia-da-informacao-programacao/servidores-de-aplicacao",
  "o": "tecnologia-da-informacao-sistemas-operacionais",
  "r": "tecnologia-da-informacao-redes-de-computadores",
  "d": "tecnologia-da-informacao-seguranca-da-informacao",
  "i": "tecnologia-da-informacao-seguranca-da-informacao",
  "y": "direito-direito-administrativo",
  "x": "direito-direito-constitucional",
  "j": "direito-direito-tributario",
  "t": "administracao-atendimento-ao-publico",
  "c": "administracao-atendimento-ao-publico",
  "u": "tecnologia-da-informacao-nocoes-de-informatica",
  "z": "direito-direito-tributario"
}
export function questionPage(topic?:Topic){
 if(!topic)return ''
 if(topic.id==='d2'||topic.id==='d4')return 'https://www.qconcursos.com/questoes-de-concursos/questoes?discipline_ids%5B%5D=46&subject_ids%5B%5D=4849'
 const slug=topic.id==='a1'?'tecnologia-da-informacao-arquitetura-de-software':topic.id==='p6'?'letras-portugues/crase':topic.id.startsWith('m')&&Number(topic.id.slice(1))>=7?'matematica-matematica':/^\w\d+$/.test(topic.id)?slugs[topic.id[0]]:null
 return slug?'https://www.qconcursos.com/questoes-de-concursos/disciplinas/'+slug+'/questoes':''
}
