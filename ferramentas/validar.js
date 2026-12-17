// Validação do site de estudos. Uso: node validar.js <arquivo.html> [--parcial]
// --parcial: não falha se DADOS.en estiver incompleto (só avisa).
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const os = require('os');

const arq = process.argv[2];
const parcial = process.argv.includes('--parcial');
const html = fs.readFileSync(arq, 'utf8');
const erros = [], avisos = [];
const err = m => erros.push(m), av = m => avisos.push(m);

// 1. node --check em cada <script>
const scripts = [...html.matchAll(/<script>\n?([\s\S]*?)<\/script>/g)].map(m => m[1]);
scripts.forEach((s, i) => {
  const f = path.join(os.tmpdir(), `hcia-check-${process.pid}-${i}.js`);
  fs.writeFileSync(f, s);
  try { execFileSync(process.execPath, ['--check', f], { stdio: 'pipe' }); }
  catch (e) { err(`node --check falhou no script ${i}: ${String(e.stderr).split('\n').slice(0, 5).join(' | ')}`); }
  finally { fs.unlinkSync(f); }
});
if (erros.length) { console.log(erros.join('\n')); process.exit(1); }

const DADOS = new Function(scripts.slice(0, 3).join('\n') + ';return DADOS;')();
const logica = scripts[3];
const mI18N = logica.match(/const I18N = (\{[\s\S]*?\n\});/);
const I18N = new Function('return ' + mI18N[1])();
// Ícones e cenas das animações (blocos 'icones' e 'animacao' dos resumos)
const ICONES = new Function('return ' + logica.match(/const ICONES = (\{[\s\S]*?\n\});/)[1])();
const mCenas = logica.match(/\/\* @inicio:cenas \*\/([\s\S]*?)\/\* @fim:cenas \*\//);
const ANIMACOES = new Function('const ANIMACOES = {};' + mCenas[1] + ';return ANIMACOES;')();
for (const [id, a] of Object.entries(ANIMACOES)) {
  for (const n of Object.values(a.nos)) if (!(n.ic in ICONES)) err(`[anim] ${id}: ícone inexistente ${n.ic}`);
  const nos = new Set(Object.keys(a.nos));
  (a.links || []).forEach(l => { if (!nos.has(l[0]) || !nos.has(l[1])) err(`[anim] ${id}: ligação com nó inexistente ${l[0]}-${l[1]}`); });
  a.passos.forEach((p, i) => {
    (p.pacotes || []).forEach(k => k.rota.forEach(r => { if (typeof r === 'string' && !nos.has(r)) err(`[anim] ${id} passo ${i + 1}: rota com nó inexistente ${r}`); }));
    (p.marcas || []).forEach(m => { if (!nos.has(m.no)) err(`[anim] ${id} passo ${i + 1}: marca em nó inexistente ${m.no}`); });
  });
}


// 2. Validação por idioma
function validarIdioma(l) {
  const d = DADOS[l]; const P = `[${l}]`;
  if (!d) { err(`${P} DADOS.${l} não existe`); return; }
  for (const k of ['capitulos', 'flashcards', 'questoes', 'glossario', 'comandos', 'comparacoes', 'plano']) if (!Array.isArray(d[k])) err(`${P} falta a lista ${k}`);
  if (!d.ensp || !Array.isArray(d.ensp.guias) || !Array.isArray(d.ensp.fontes)) err(`${P} falta ensp {fontes, guias}`);
  const dup = (arr, nome) => { const s = new Set(); arr.forEach(x => { if (s.has(x)) err(`${P} ID duplicado em ${nome}: ${x}`); s.add(x); }); };
  const caps = d.capitulos || [];
  dup(caps.map(c => c.id), 'capitulos');
  const blocosOk = (bs, onde) => (bs || []).forEach((b, i) => {
    const tipos = ['texto', 'lista', 'definicoes', 'codigo', 'tabela', 'prova', 'alerta', 'icones', 'animacao'];
    if (!tipos.includes(b.tipo)) err(`${P} ${onde} bloco ${i}: tipo inválido "${b.tipo}"`);
    if (b.tipo === 'tabela') b.linhas.forEach((ln, j) => { if (ln.length !== b.cabecalho.length) av(`${P} ${onde} tabela "${b.titulo || ''}" linha ${j}: ${ln.length} colunas, cabeçalho tem ${b.cabecalho.length}`); });
    if (b.tipo === 'codigo' && typeof b.codigo !== 'string') err(`${P} ${onde} bloco código sem texto`);
    if (b.tipo === 'animacao') {
      const a = ANIMACOES[b.id];
      if (!a) err(`${P} ${onde}: animação inexistente ${b.id}`);
      else if (!Array.isArray(b.passos) || b.passos.length !== a.passos.length) err(`${P} ${onde}: ${b.id} tem ${a.passos.length} passos e ${(b.passos || []).length} legendas`);
    }
    if (b.tipo === 'icones') (b.itens || []).forEach(it => { if (!(it[0] in ICONES)) err(`${P} ${onde}: ícone inexistente ${it[0]}`); });
    if ((b.tipo === 'lista' || b.tipo === 'prova' || b.tipo === 'definicoes') && !Array.isArray(b.itens)) err(`${P} ${onde} bloco ${b.tipo} sem itens`);
  });
  caps.forEach(c => {
    dup(c.topicos.map(t => t.id), `tópicos de ${c.id}`);
    c.topicos.forEach(t => {
      blocosOk(t.blocos, `${c.id}/${t.id}`);
      if (!c.exemplo && !t.blocos.some(b => b.tipo === 'prova') && Number(c.numero) >= 13) av(`${P} ${c.id}/${t.id} sem bloco "prova"`);
    });
  });
  const topicoExiste = (cap, top) => { const c = caps.find(x => x.id === cap); return c && (!top || c.topicos.some(t => t.id === top)); };
  dup((d.flashcards || []).map(f => f.id), 'flashcards');
  (d.flashcards || []).forEach(f => {
    if (!topicoExiste(f.cap, f.topico)) err(`${P} flashcard ${f.id}: tópico/capítulo inexistente ${f.cap}/${f.topico}`);
    if (/<[a-z]/i.test(f.frente + f.verso)) av(`${P} flashcard ${f.id} contém HTML (será escapado)`);
  });
  dup((d.questoes || []).map(q => q.id), 'questoes');
  const validarQuestao = q => {
    if (!topicoExiste(q.cap, q.topico)) err(`${P} questão ${q.id}: tópico/capítulo inexistente ${q.cap}/${q.topico}`);
    if (!['unica', 'multipla', 'vf', 'lacuna'].includes(q.tipo)) err(`${P} questão ${q.id}: tipo inválido`);
    if (q.tipo === 'unica' || q.tipo === 'multipla') {
      if (!Array.isArray(q.opcoes) || q.opcoes.length < 2) err(`${P} questão ${q.id}: opções ausentes`);
      if (!Array.isArray(q.correta) || !q.correta.length) err(`${P} questão ${q.id}: correta ausente`);
      else q.correta.forEach(i => { if (!Number.isInteger(i) || i < 0 || i >= q.opcoes.length) err(`${P} questão ${q.id}: índice correto ${i} fora das opções`); });
      if (q.tipo === 'unica' && q.correta.length !== 1) err(`${P} questão ${q.id}: "unica" com ${q.correta.length} corretas`);
      if (q.tipo === 'multipla' && q.correta.length < 2) av(`${P} questão ${q.id}: "multipla" com só 1 correta`);
    }
    if (q.tipo === 'vf' && typeof q.correta !== 'boolean') err(`${P} questão ${q.id}: vf sem booleano`);
    if (q.tipo === 'vf' && q.opcoes) err(`${P} questão ${q.id}: vf não deve ter opções`);
    if (q.tipo === 'lacuna' && (!Array.isArray(q.correta) || !q.correta.every(x => typeof x === 'string' && x.trim()))) err(`${P} questão ${q.id}: lacuna sem respostas`);
    if (!q.explicacao) av(`${P} questão ${q.id} sem explicação`);
  };
  (d.questoes || []).forEach(validarQuestao);
  // Abas Simulado e Mock: mesmo formato das questões, mais gabaritoVisivel e figura
  ['simulado', 'mock'].forEach(p => {
    const qs = d.provas?.[p];
    if (!Array.isArray(qs)) { err(`${P} falta a lista provas.${p}`); return; }
    dup(qs.map(q => q.id), `provas.${p}`);
    qs.forEach(q => {
      validarQuestao(q);
      if (typeof q.gabaritoVisivel !== 'boolean') err(`${P} questão ${q.id}: gabaritoVisivel ausente`);
      if (q.figura && !DADOS.figuras?.[q.id]) err(`${P} questão ${q.id}: figura ausente em DADOS.figuras`);
    });
  });
  const glos = new Set();
  (d.glossario || []).forEach(g => {
    const k = g.termo.toLowerCase(); if (glos.has(k)) err(`${P} termo duplicado no glossário: ${g.termo}`); glos.add(k);
    if (g.cap && !caps.some(c => c.id === g.cap)) err(`${P} glossário ${g.termo}: cap ${g.cap} inexistente`);
    if (g.exemplo) av(`${P} glossário ${g.termo} ainda "a confirmar"`);
  });
  (d.comandos || []).forEach(g => {
    if (g.cap && !caps.some(c => c.id === g.cap)) err(`${P} comandos "${g.tema}": cap inexistente`);
    if (!g.cap) av(`${P} comandos "${g.tema}" sem cap`);
    if (g.exemplo) av(`${P} comandos "${g.tema}" ainda "a confirmar"`);
  });
  (d.comparacoes || []).forEach(c => {
    if (c.cap && !caps.some(x => x.id === c.cap)) err(`${P} comparação "${c.titulo}": cap inexistente`);
    c.linhas.forEach((ln, j) => { if (ln.length !== c.cabecalho.length) av(`${P} comparação "${c.titulo}" linha ${j}: colunas diferentes do cabeçalho`); });
  });
  dup((d.plano || []).map(p => p.id), 'plano');
  const guias = d.ensp?.guias || [];
  dup(guias.map(g => g.id), 'guias eNSP');
  guias.forEach(g => {
    if (g.cap && !caps.some(c => c.id === g.cap)) err(`${P} guia ${g.id}: cap ${g.cap} inexistente`);
    if (!Array.isArray(g.passos) || !g.passos.length) err(`${P} guia ${g.id} sem passos`);
    dup((g.passos || []).map(p => p.id), `passos do guia ${g.id}`);
    (g.passos || []).forEach(p => blocosOk(p.blocos, `guia ${g.id}/${p.id}`));
    if (Array.isArray(g.topologia)) blocosOk(g.topologia, `guia ${g.id}/topologia`);
    if (Array.isArray(g.objetivo)) blocosOk(g.objetivo, `guia ${g.id}/objetivo`);
    blocosOk(g.verificacao, `guia ${g.id}/verificacao`); blocosOk(g.problemasComuns, `guia ${g.id}/problemas`);
  });
}
validarIdioma('pt');
validarIdioma('en');

// 3. Paridade PT/EN
const paridade = [];
const pErr = m => (parcial ? av : err)('[paridade] ' + m);
function compararListas(nome, a = [], b = [], chave, extra) {
  if (a.length !== b.length) pErr(`${nome}: PT tem ${a.length}, EN tem ${b.length}`);
  const n = Math.min(a.length, b.length);
  for (let i = 0; i < n; i++) {
    const ka = chave(a[i]), kb = chave(b[i]);
    if (ka !== kb) { pErr(`${nome}[${i}]: PT "${ka}" x EN "${kb}" (ordem/ID diferente)`); continue; }
    extra && extra(a[i], b[i], `${nome} ${ka}`);
  }
}
const codigos = bs => (bs || []).filter(b => b.tipo === 'codigo').map(b => b.codigo);
const tiposBlocos = bs => (bs || []).map(b => b.tipo).join(',');
function compararBlocos(a, b, onde) {
  const anims = bs => (bs || []).filter(x => x.tipo === 'animacao' || x.tipo === 'icones').map(x => x.id || (x.itens || []).map(i => i[0]).join('/')).join(',');
  if (anims(a) !== anims(b)) pErr(`${onde}: animações/ícones diferentes entre PT e EN`);
  const ca = codigos(a), cb = codigos(b);
  if (ca.length !== cb.length) pErr(`${onde}: ${ca.length} blocos de código em PT, ${cb.length} em EN`);
  else ca.forEach((c, i) => { if (c !== cb[i]) pErr(`${onde}: bloco de código ${i} diferente entre PT e EN`); });
  if (tiposBlocos(a) !== tiposBlocos(b)) av(`[paridade] ${onde}: sequência de blocos difere (PT ${tiposBlocos(a)} | EN ${tiposBlocos(b)})`);
}
const pt = DADOS.pt, en = DADOS.en || {};
compararListas('capitulos', pt.capitulos, en.capitulos, c => c.id, (a, b, o) => {
  if (a.numero !== b.numero) pErr(`${o}: número difere`);
  compararListas(`${o}.topicos`, a.topicos, b.topicos, t => t.id, (x, y, oo) => compararBlocos(x.blocos, y.blocos, oo));
});
compararListas('flashcards', pt.flashcards, en.flashcards, f => f.id, (a, b, o) => {
  if (a.cap !== b.cap || a.topico !== b.topico) pErr(`${o}: cap/tópico difere`);
});
compararListas('questoes', pt.questoes, en.questoes, q => q.id, (a, b, o) => {
  if (a.cap !== b.cap || a.topico !== b.topico || a.tipo !== b.tipo) pErr(`${o}: cap/tópico/tipo difere`);
  if (a.tipo !== 'lacuna' && JSON.stringify(a.correta) !== JSON.stringify(b.correta)) pErr(`${o}: "correta" difere`);
  if ((a.opcoes || []).length !== (b.opcoes || []).length) pErr(`${o}: número de opções difere`);
  const fa = a.fonte || '', fb = b.fonte || '';
  const mapa = { 'Quiz do material': 'Material quiz', 'Quiz do material (adaptada)': 'Material quiz (adapted)', 'Gerada a partir do material': 'Generated from the material' };
  if (fa && mapa[fa] !== fb) pErr(`${o}: fonte "${fa}" x "${fb}"`);
});
['simulado', 'mock'].forEach(p => compararListas(`provas.${p}`, pt.provas?.[p], en.provas?.[p], q => q.id, (a, b, o) => {
  if (a.cap !== b.cap || a.topico !== b.topico || a.tipo !== b.tipo) pErr(`${o}: cap/tópico/tipo difere`);
  if (a.tipo !== 'lacuna' && JSON.stringify(a.correta) !== JSON.stringify(b.correta)) pErr(`${o}: "correta" difere`);
  if ((a.opcoes || []).length !== (b.opcoes || []).length) pErr(`${o}: número de opções difere`);
  if (a.gabaritoVisivel !== b.gabaritoVisivel || !!a.figura !== !!b.figura) pErr(`${o}: gabaritoVisivel/figura difere`);
}));
compararListas('glossario', pt.glossario, en.glossario, g => g.cap + '|' + g.termo, null);
compararListas('comandos', pt.comandos, en.comandos, g => g.cap || '', (a, b, o) => {
  compararListas(`${o}.itens`, a.itens, b.itens, i => i.cmd, null);
});
compararListas('comparacoes', pt.comparacoes, en.comparacoes, c => c.cap || '', (a, b, o) => {
  if (a.cabecalho.length !== b.cabecalho.length || a.linhas.length !== b.linhas.length) pErr(`${o} (${a.titulo}): dimensões diferentes`);
});
compararListas('plano', pt.plano, en.plano, p => p.id, null);
compararListas('ensp.fontes', pt.ensp?.fontes, en.ensp?.fontes, f => f.url || f.titulo, null);
compararListas('ensp.guias', pt.ensp?.guias, en.ensp?.guias, g => g.id, (a, b, o) => {
  if (a.cap !== b.cap) pErr(`${o}: cap difere`);
  compararListas(`${o}.passos`, a.passos, b.passos, p => p.id, (x, y, oo) => compararBlocos(x.blocos, y.blocos, oo));
  compararBlocos(a.topologia, b.topologia, `${o}.topologia`);
  compararBlocos(a.verificacao, b.verificacao, `${o}.verificacao`);
  compararBlocos(a.problemasComuns, b.problemasComuns, `${o}.problemasComuns`);
});

// 4. I18N: chaves dos dois lados e chaves usadas no código
const kp = Object.keys(I18N.pt), ke = Object.keys(I18N.en);
kp.filter(k => !(k in I18N.en)).forEach(k => err(`[i18n] chave em pt e não em en: ${k}`));
ke.filter(k => !(k in I18N.pt)).forEach(k => err(`[i18n] chave em en e não em pt: ${k}`));
kp.forEach(k => { if (typeof I18N.pt[k] !== typeof I18N.en[k]) err(`[i18n] ${k}: tipo difere entre pt e en`); });
const usadas = new Set([...logica.matchAll(/\bt\('([^']+)'/g)].map(m => m[1]));
html.replace(/data-i18n(?:-aria)?="([^"]+)"/g, (_, k) => usadas.add(k));
[...usadas].filter(k => !k.endsWith('.') && !(k in I18N.pt)).forEach(k => err(`[i18n] chave usada e não definida: ${k}`));

// Resumo
const resumo = l => { const d = DADOS[l] || {}; return `${l}: ${d.capitulos?.length || 0} caps, ${d.flashcards?.length || 0} cards, ${d.questoes?.length || 0} questões, ${d.glossario?.length || 0} termos, ${d.comandos?.length || 0} grupos cmd, ${d.comparacoes?.length || 0} comparações, ${d.ensp?.guias?.length || 0} guias eNSP, ${d.provas?.simulado?.length || 0} simulado, ${d.provas?.mock?.length || 0} mock`; };
console.log(resumo('pt')); console.log(resumo('en'));
const porCap = {};
(pt.questoes || []).forEach(q => { porCap[q.cap] = porCap[q.cap] || { q: 0, f: 0, tipos: new Set() }; porCap[q.cap].q++; porCap[q.cap].tipos.add(q.tipo); });
(pt.flashcards || []).forEach(f => { porCap[f.cap] = porCap[f.cap] || { q: 0, f: 0, tipos: new Set() }; porCap[f.cap].f++; });
Object.entries(porCap).forEach(([c, v]) => {
  if (Number(c.slice(3)) >= 13) {
    if (v.f < 15) err(`${c}: só ${v.f} flashcards (mín. 15)`);
    if (v.q < 9 || v.q > 14) err(`${c}: ${v.q} questões (esperado 9 a 14)`);
    if (v.tipos.size < 4) av(`${c}: questões usam só ${[...v.tipos].join(', ')}`);
  }
});
if (avisos.length) console.log(`\nAVISOS (${avisos.length}):\n` + avisos.slice(0, 60).join('\n') + (avisos.length > 60 ? `\n... +${avisos.length - 60}` : ''));
if (erros.length) { console.log(`\nERROS (${erros.length}):\n` + erros.slice(0, 80).join('\n') + (erros.length > 80 ? `\n... +${erros.length - 80}` : '')); process.exit(1); }
console.log('\nVALIDAÇÃO OK');
