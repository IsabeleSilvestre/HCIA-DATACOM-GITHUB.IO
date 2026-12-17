// Monta tanenbaum-redes-estudos.html a partir de shell.html + cap01..cap08.js e valida o conteúdo.
// Uso (na pasta tanenbaum):  node fontes/montar.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const dir = __dirname, saida = path.join(dir, '..', 'tanenbaum-redes-estudos.html');
const caps = fs.readdirSync(dir).filter(f => /^cap\d\d\.js$/.test(f)).sort();
const codigo = caps.map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n');
const codigoEx = fs.readFileSync(path.join(dir, 'exercicios.js'), 'utf8');

// validação
const ctx = { CAPITULOS: [] }; vm.createContext(ctx); vm.runInContext(codigo + '\n' + codigoEx + '\nthis.EXERCICIOS = EXERCICIOS;', ctx);
const erros = [], ids = new Set();
const tiposBloco = ['texto','lista','definicoes','tabela','prova','alerta','formula'];
ctx.CAPITULOS.forEach((c, i) => {
  if (c.numero !== i + 1) erros.push(`${c.id}: numero fora de ordem`);
  [c.id, ...c.topicos.map(t => c.id + '/' + t.id)].forEach(id => { if (ids.has(id)) erros.push('ID repetido: ' + id); ids.add(id); });
  c.topicos.forEach(t => t.blocos.forEach(b => { if (!tiposBloco.includes(b.tipo)) erros.push(`${c.id}/${t.id}: bloco ${b.tipo}`);
    if (b.tipo === 'tabela') b.linhas.forEach(l => { if (l.length !== b.cabecalho.length) erros.push(`${c.id}/${t.id}: linha com ${l.length} colunas`); }); }));
  c.questoes.forEach(q => {
    if (ids.has(q.id)) erros.push('ID repetido: ' + q.id); ids.add(q.id);
    if (!q.enunciado || !q.explicacao || !q.ref) erros.push(q.id + ': campo vazio');
    if (q.tipo === 'vf') { if (typeof q.correta !== 'boolean') erros.push(q.id + ': vf sem booleano'); }
    else if (q.tipo === 'unica' || q.tipo === 'multipla') {
      if (!Array.isArray(q.correta) || !q.correta.length) erros.push(q.id + ': sem resposta');
      else if (q.correta.some(k => k < 0 || k >= q.opcoes.length)) erros.push(q.id + ': índice inválido');
      if (q.tipo === 'unica' && q.correta.length !== 1) erros.push(q.id + ': unica com várias');
      if (q.tipo === 'multipla' && q.correta.length < 2) erros.push(q.id + ': multipla com uma');
    } else erros.push(q.id + ': tipo ' + q.tipo);
  });
});
Object.entries(ctx.EXERCICIOS).forEach(([cap, lista]) => {
  if (!ctx.CAPITULOS.some(c => c.id === cap)) erros.push('exercicios: capitulo desconhecido ' + cap);
  lista.forEach(e => { if (ids.has(e.id)) erros.push('ID repetido: ' + e.id); ids.add(e.id);
    if (!e.enunciado || !e.resposta || !e.ref || !Array.isArray(e.passos) || !e.passos.length) erros.push(e.id + ': campo vazio'); });
});
if (erros.length) { console.error('ERROS:\n' + erros.join('\n')); process.exit(1); }

const shell = fs.readFileSync(path.join(dir, 'shell.html'), 'utf8');
if ((codigo + codigoEx).includes('</script')) { console.error('conteúdo contém </script'); process.exit(1); }
fs.writeFileSync(saida, shell.replace('/*@CAPITULOS@*/', () => codigo).replace('/*@EXERCICIOS@*/', () => codigoEx));
const nq = ctx.CAPITULOS.reduce((a, c) => a + c.questoes.length, 0);
const ne = Object.values(ctx.EXERCICIOS).reduce((a, l) => a + l.length, 0);
console.log(`OK: ${ctx.CAPITULOS.length} capítulos, ${ctx.CAPITULOS.reduce((a,c)=>a+c.topicos.length,0)} tópicos, ${nq} questões, ${ne} exercícios -> ${saida}`);
