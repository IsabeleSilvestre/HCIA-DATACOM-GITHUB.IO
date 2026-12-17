// Teste de interface com jsdom. Uso: node teste-ui.js <arquivo.html>
const fs = require('fs');
const path = require('path');
const { JSDOM, VirtualConsole } = require(path.join(__dirname, 'node_modules', 'jsdom'));

const html = fs.readFileSync(process.argv[2], 'utf8');
const problemas = [];
const log = [];

// Progresso salvo no formato ANTIGO (sem idioma e sem ensp), para testar compatibilidade
const progressoAntigo = {
  versao: 1, capsEstudados: { cap01: 1700000000000 },
  cards: { 'c01-f01': { caixa: 3, proxima: 0, acertos: 3, erros: 0, ultima: 'acertei' } },
  historicoQuestoes: { 'c01-q01': { acertos: 1, erros: 0, ultima: true }, 'c02-q05': { acertos: 0, erros: 1, ultima: false } },
  marcadas: { 'c02-q05': true },
  tentativas: [{ id: 't1700000000000', data: 1700000000000, modo: 'treino', total: 2, acertos: 1, tempoSeg: 50,
    porCap: { cap01: { t: 1, a: 1 }, cap02: { t: 1, a: 0 } }, porTopico: { 'cap01|comunicacao': { t: 1, a: 1 }, 'cap02|pdu': { t: 1, a: 0 } },
    erradas: ['c02-q05'], respostas: { 'c01-q01': [2, 3], 'c02-q05': 'pacote' }, esgotado: false, pct: 50 }],
  anotacoes: { cap01: 'minha nota' }, plano: { 'p-prep-1': true }, planoExtra: [], tema: 'dark'
};

const vc = new VirtualConsole();
vc.on('error', m => problemas.push('console.error: ' + m));
vc.on('warn', m => problemas.push('console.warn: ' + m));
vc.on('jsdomError', e => problemas.push('jsdomError: ' + (e.stack || e.message)));

const dom = new JSDOM(html, {
  url: 'http://localhost/hcia.html', runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc,
  beforeParse(w) {
    w.localStorage.setItem('hcia-datacom-v2:progresso', JSON.stringify(progressoAntigo));
    w.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
    w.confirm = () => true;
    w.scrollTo = () => {};
    w.Element.prototype.scrollIntoView = function () {};
    w.addEventListener('error', ev => problemas.push('window.onerror: ' + ev.message));
  }
});
const w = dom.window, d = w.document;
const $ = s => d.querySelector(s);
const $$ = s => [...d.querySelectorAll(s)];
const ir = h => { w.location.hash = h; w.dispatchEvent(new w.HashChangeEvent('hashchange')); };
const clicar = el => { if (!el) throw new Error('elemento não encontrado'); el.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); };
const mudar = (el, v) => { if (v !== undefined) { if (el.type === 'checkbox') el.checked = v; else el.value = v; } el.dispatchEvent(new w.Event('change', { bubbles: true })); };
const estado = () => JSON.parse(w.localStorage.getItem('hcia-datacom-v2:progresso'));

// Extrai I18N para comparar textos
const logica = [...html.matchAll(/<script>\n?([\s\S]*?)<\/script>/g)].map(m => m[1])[3];
const I18N = new Function('return ' + logica.match(/const I18N = (\{[\s\S]*?\n\});/)[1])();
const frasesDe = l => Object.entries(I18N[l]).filter(([k, v]) => typeof v === 'string' && v !== I18N[l === 'pt' ? 'en' : 'pt'][k] && v.replace(/<[^>]+>/g, '').length >= 10 && / /.test(v))
  .map(([, v]) => v.replace(/<[^>]+>/g, '').replace(/&gt;/g, '>').replace(/&lt;/g, '<'));
const FRASES = { pt: frasesDe('pt'), en: frasesDe('en') };

function textoVisivel() {
  const sec = $$('main .aba').find(s => !s.hidden);
  const partes = [];
  const walk = n => {
    if (n.nodeType === 3) { partes.push(n.textContent); return; }
    if (n.nodeType !== 1) return;
    if (/^(CODE|PRE|KBD|SCRIPT|STYLE|TEXTAREA)$/.test(n.tagName)) return;
    if (n.tagName === 'OPTION' || n.tagName === 'SELECT') { partes.push(n.textContent); return; }
    n.childNodes.forEach(walk);
    for (const a of ['placeholder', 'aria-label', 'title']) if (n.getAttribute && n.getAttribute(a)) partes.push(n.getAttribute(a));
  };
  walk($('header')); if (sec) walk(sec);
  return partes.join(' ').replace(/\s+/g, ' ');
}
const PT_MARCAS = /\b(não|você|questões|questão|capítulo|cartões|estudado|anotações|próxim[oa]|Início|Resumos|Questionário|tentativas?|revisar|aprende|quadros?|enlace|camada|sem tag|roteador)\b|[ãõçâêô]/i;
function checarIdioma(rotulo) {
  const lang = w.document.documentElement.lang === 'en' ? 'en' : 'pt';
  const txt = textoVisivel();
  const outro = lang === 'pt' ? 'en' : 'pt';
  const vaz = FRASES[outro].filter(f => txt.includes(f));
  if (vaz.length) problemas.push(`[${rotulo}] texto de interface em ${outro} no modo ${lang}: ${vaz.slice(0, 5).join(' | ')}`);
  if (lang === 'en') {
    const m = txt.match(new RegExp('.{0,40}(' + PT_MARCAS.source + ').{0,40}', 'i'));
    if (m) problemas.push(`[${rotulo}] possível português no modo en: “${m[0]}”`);
  }
}

function abrirTudo(lang) {
  const abas = ['painel', 'resumos', 'ensp', 'flashcards', 'questionario', 'simulado', 'mock', 'resultados', 'extras',
    'extras/glossario', 'extras/comandos', 'extras/comparacoes', 'extras/anotacoes', 'extras/plano', 'extras/backup'];
  for (const a of abas) {
    ir('#' + a);
    const aba = a.split('/')[0];
    const sec = $('#aba-' + aba);
    if (!sec || sec.hidden || !sec.innerHTML.trim()) problemas.push(`[${lang}] aba ${a} não renderizou`);
    checarIdioma(`${lang} #${a}`);
  }
  // todos os capítulos do resumo
  const caps = new Function(logica.slice(0, 0) + 'return 0')(); // noop
  const ids = [...d.querySelectorAll('[data-campo="resumo-sel"] option')].map(o => o.value);
  let nAnim = 0, nPassos = 0;
  for (const id of ids) {
    ir('#resumos/' + id); checarIdioma(`${lang} #resumos/${id}`);
    // animações: percorre todos os passos e confere legenda, pontos e idioma
    for (const fig of $$('#aba-resumos .anim')) {
      nAnim++;
      const pontos = fig.querySelectorAll('.anim-pontos button').length;
      if (!pontos) problemas.push(`[${lang}] ${id}: animação ${fig.id} sem passos`);
      for (let i = 0; i < pontos; i++) {
        clicar(fig.querySelector(`[data-acao="anim-ir"][data-i="${i}"]`)); nPassos++;
        if (!fig.querySelector('.anim-legenda').textContent.trim()) problemas.push(`[${lang}] ${id}: ${fig.id} passo ${i + 1} sem legenda`);
        checarIdioma(`${lang} ${id} ${fig.id} passo ${i + 1}`);
      }
      clicar(fig.querySelector('[data-acao="anim-play"]'));
      if (!/⏸/.test(fig.querySelector('.anim-play').textContent)) problemas.push(`[${lang}] ${id}: botão play não mudou para pausar`);
      clicar(fig.querySelector('[data-acao="anim-play"]'));
    }
  }
  if (!$('#ic-switch')) problemas.push('ícones não foram injetados');
  log.push(`[${lang}] ${nAnim} animações, ${nPassos} passos percorridos`);
  log.push(`[${lang}] ${abas.length} abas + ${ids.length} resumos abertos`);
}

try {
  // 0. Compatibilidade com progresso antigo
  const e0 = estado();
  if (d.documentElement.lang !== 'pt-BR') problemas.push('idioma padrão não é pt-BR: ' + d.documentElement.lang);
  if (d.documentElement.dataset.theme !== 'dark') problemas.push('tema salvo (dark) não foi aplicado');
  ir('#painel');
  if (!/1/.test($('#aba-painel').textContent)) problemas.push('painel não mostra progresso antigo');
  ir('#resultados/t1700000000000');
  if (!$('#aba-resultados').textContent.includes('50%')) problemas.push('tentativa antiga não aparece nos resultados');
  ir('#questionario');
  if (!$('#aba-questionario').textContent.includes('(1)')) problemas.push('questão marcada antiga não aparece');
  log.push('progresso antigo carregado: ok');

  // 1. Português: todas as abas
  abrirTudo('pt');

  // 2. Flashcard em PT
  ir('#flashcards/cap02');
  clicar($('[data-acao="fc-virar"].flash'));
  if (!$('.flash').classList.contains('virado')) problemas.push('flashcard não virou');
  clicar($('[data-acao="fc-acertei"]'));
  if (!estado().cards['c02-f01']) problemas.push('resposta do flashcard não foi salva');
  log.push('flashcard virado e respondido');

  // 3. Questionário curto em PT, trocando o idioma no meio
  ir('#questionario');
  clicar($('[data-acao="q-cap"][data-cap="cap01"]') || (() => { ir('#painel'); return $('[data-acao="q-cap"][data-cap="cap01"]'); })());
  const responder = () => {
    const lac = $('.lacuna-input');
    if (lac) { lac.value = 'x'; lac.dispatchEvent(new w.Event('input', { bubbles: true })); }
    else clicar($('.opcao'));
    clicar($('[data-acao="q-confirmar"]'));
    if (!$('.feedback')) problemas.push('feedback não apareceu após confirmar');
  };
  responder(); checarIdioma('pt quiz q1');
  clicar($('[data-acao="q-proxima"]'));
  clicar($('#btn-idioma'));                          // troca para EN no meio
  if (d.documentElement.lang !== 'en') problemas.push('html lang não mudou para en');
  if ($('#btn-idioma').textContent !== 'EN') problemas.push('botão de idioma não mostra EN');
  if (!$('.questao')) problemas.push('questionário foi perdido ao trocar de idioma');
  checarIdioma('en quiz q2 (após troca)');
  responder(); checarIdioma('en quiz q2 respondida');
  clicar($('[data-acao="q-proxima"]'));
  responder();
  clicar($('[data-acao="q-finalizar"]'));
  if (!/#resultados\//.test(w.location.hash)) problemas.push('não foi para o resultado');
  w.dispatchEvent(new w.HashChangeEvent('hashchange'));
  if (!$('.anel')) problemas.push('resultado não renderizou');
  checarIdioma('en resultado');
  const tent = estado().tentativas;
  if (tent.length !== 2 || tent[0].total !== 3) problemas.push('tentativa nova não salva corretamente: ' + JSON.stringify(tent[0] && { total: tent[0].total }));
  log.push(`questionário de 3 questões feito com troca de idioma; nota ${tent[0].acertos}/${tent[0].total}`);

  // 4. Inglês: todas as abas
  abrirTudo('en');

  // 5. Flashcard e questionário em EN
  ir('#flashcards/cap03');
  clicar($('.flash')); clicar($('[data-acao="fc-errei"]'));
  checarIdioma('en flashcards');

  // 5b. Abas Simulado e Mock (em EN): percorre todas as questões, faz uma prova curta e um treino
  for (const prova of ['simulado', 'mock']) {
    const S = s => $(`#aba-${prova} ${s}`), SS = s => $$(`#aba-${prova} ${s}`);
    ir('#' + prova);
    mudar(S('[data-campo="pv-qtd"]'), 1000);           // todas
    clicar(S('[data-acao="pv-iniciar"]'));
    const n = SS('.grade-q button').length;
    if (!n) { problemas.push(`${prova}: prova não começou`); continue; }
    for (let i = 0; i < n; i++) { clicar(S(`[data-acao="pv-ir"][data-i="${i}"]`)); checarIdioma(`en ${prova} q${i + 1}`); }
    clicar(S('[data-acao="pv-ir"][data-i="0"]'));
    const responderProva = () => { const lac = S('.lacuna-input'); if (lac) { lac.value = 'x'; lac.dispatchEvent(new w.Event('input', { bubbles: true })); } else clicar(S('[data-acao="pv-op"]')); };
    responderProva(); clicar(S('[data-acao="pv-proxima"]')); responderProva();
    clicar(S('[data-acao="pv-finalizar"]'));
    w.dispatchEvent(new w.HashChangeEvent('hashchange'));
    if (!new RegExp('#' + prova + '/resultado/').test(w.location.hash)) problemas.push(`${prova}: não foi para o resultado`);
    if (!S(`.anel`)) problemas.push(`${prova}: resultado não renderizou`);
    if (!S(`.plano-estudo`)) problemas.push(`${prova}: plano de estudo não apareceu`);
    checarIdioma(`en ${prova} resultado`);
    const rp = estado().provas?.[prova];
    if (!rp || rp.length !== 1 || rp[0].total !== n || rp[0].emBranco !== n - 2) problemas.push(`${prova}: resultado não salvo corretamente`);
    // treino a partir das erradas
    clicar(S('[data-acao="pv-refazer"]')); w.dispatchEvent(new w.HashChangeEvent('hashchange'));
    if (!S(`[data-acao="pv-confirmar"]`)) problemas.push(`${prova}: treino das erradas não começou`);
    responderProva(); clicar(S('[data-acao="pv-confirmar"]'));
    if (!S(`.feedback`)) problemas.push(`${prova}: feedback do treino não apareceu`);
    checarIdioma(`en ${prova} treino`);
    clicar(S('[data-acao="pv-finalizar"]'));
    w.dispatchEvent(new w.HashChangeEvent('hashchange'));
    if (estado().provas[prova].length !== 2 || estado().provas[prova][0].total !== 1) problemas.push(`${prova}: treino não salvo`);
    ir('#' + prova); checarIdioma(`en ${prova} início com histórico`);
    log.push(`${prova}: ${n} questões abertas em EN, prova e treino salvos`);
  }

  // 6. eNSP Pro: marcar um passo
  ir('#ensp');
  const chk = $('[data-campo="ensp-passo"]');
  if (chk) {
    mudar(chk, true);
    const ee = estado().ensp;
    if (!ee || !Object.keys(ee).length) problemas.push('passo do eNSP não foi salvo');
    if (!$('[data-campo="ensp-passo"]').checked) problemas.push('checkbox do eNSP não ficou marcado');
    checarIdioma('en ensp');
    ir('#painel'); checarIdioma('en painel com ensp');
    ir('#extras/plano'); if (!$('#aba-extras').textContent.includes('eNSP')) problemas.push('plano não mostra eNSP Pro');
    log.push('passo do eNSP marcado e salvo');
  } else log.push('eNSP Pro ainda sem guias (passo não testado)');

  // 7. Volta para PT e confere persistência
  clicar($('#btn-idioma'));
  if (d.documentElement.lang !== 'pt-BR') problemas.push('não voltou para pt-BR');
  ir('#painel'); checarIdioma('pt painel final');
  const ef = estado();
  if (ef.idioma !== 'pt') problemas.push('idioma não salvo');
  clicar($('#btn-idioma'));
  if (estado().idioma !== 'en') problemas.push('idioma en não salvo');
  clicar($('#btn-tema'));
  if (estado().tema !== 'light') problemas.push('tema não salvo');
  if (!estado().anotacoes.cap01 || !estado().plano['p-prep-1']) problemas.push('progresso antigo perdido');
  log.push('idioma e tema salvos; progresso antigo preservado');
} catch (e) {
  problemas.push('EXCEÇÃO no teste: ' + e.stack);
}

console.log(log.join('\n'));
if (problemas.length) { console.log(`\nPROBLEMAS (${problemas.length}):\n` + problemas.slice(0, 60).join('\n')); process.exit(1); }
console.log('\nTESTE DE INTERFACE OK');
