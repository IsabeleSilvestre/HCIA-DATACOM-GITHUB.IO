// Mostra itens de um capítulo em formato compacto. Uso: node ver.js <html> <cap> [fq|cap|ext] [lang]
const fs=require('fs');const h=fs.readFileSync(process.argv[2],'utf8');
const ss=[...h.matchAll(/<script>\n([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const D=new Function(ss[0]+ss[1]+ss[2]+';return DADOS;')();const l=process.argv[5]||'pt';const d=D[l];const cap=process.argv[3];const modo=process.argv[4]||'fq';
if(modo==='fq'){d.flashcards.filter(f=>f.cap===cap).forEach(f=>console.log(`F ${f.id}|${f.topico}|${f.frente}|${f.verso}`));
d.questoes.filter(q=>q.cap===cap).forEach(q=>console.log(`Q ${q.id}|${q.topico}|${q.tipo}|${q.fonte}|${q.enunciado}|${JSON.stringify(q.opcoes||null)}|${JSON.stringify(q.correta)}|${q.explicacao}`));}
if(modo==='ext'){d.glossario.forEach((g,i)=>console.log(`G${i} ${g.termo}|${g.nome}|${g.definicao}|${g.cap||''}`));
d.comandos.forEach((g,i)=>{console.log(`C${i} ${g.tema}|${g.cap}`);g.itens.forEach(x=>console.log(`  ${x.cmd} => ${x.desc}`))});
d.comparacoes.forEach((c,i)=>{console.log(`T${i} ${c.titulo}|${c.cap}|${JSON.stringify(c.cabecalho)}${c.nota?'|nota:'+c.nota:''}`);c.linhas.forEach(x=>console.log('  '+JSON.stringify(x)))});
d.plano.forEach(p=>console.log(`P ${p.id}|${p.etapa}|${p.tarefa}`));}
