// Insere blocos novos DENTRO de tópicos existentes dos resumos (PT e EN no mesmo ponto).
// Uso: node inserir-blocos.js <arquivo.html> <blocos.js>
// blocos.js exporta [{ cap, topico, depois, pt: {bloco}, en: {bloco} }]; "depois" é o índice do bloco
// existente após o qual o novo entra (-1 = início). Blocos de animação/ícones já presentes são pulados.
const fs = require('fs');
const path = require('path');
const [arq, fonte] = process.argv.slice(2);
let h = fs.readFileSync(arq, 'utf8');
const itens = require(path.resolve(fonte));

// Percorre um array literal a partir de "[" e devolve o fim de cada elemento de nível 0.
function elementos(txt, abre) {
  const fins = []; let prof = 0, i = abre + 1, temItem = false;
  while (i < txt.length) {
    const c = txt[i];
    if (c === '"' || c === "'" || c === '`') { const q = c; i++; while (txt[i] !== q) { if (txt[i] === '\\') i++; i++; } i++; temItem = true; continue; }
    if (c === '/' && txt[i + 1] === '/') { i = txt.indexOf('\n', i); continue; }
    if (c === '/' && txt[i + 1] === '*') { i = txt.indexOf('*/', i) + 2; continue; }
    if ('[{('.includes(c)) { prof++; temItem = true; }
    else if (']})'.includes(c)) {
      if (prof === 0) { if (temItem) fins.push(i); return { fins, fecha: i }; }
      prof--; if (prof === 0) { fins.push(i + 1); temItem = false; }
    } else if (c === ',' && prof === 0) temItem = false;
    else if (!/\s/.test(c) && prof === 0) temItem = true;
    i++;
  }
  throw new Error('array não fechado');
}
function localizar(lang, cap, topico) {
  const ini = h.indexOf(`DADOS.${lang} = {`);
  const fimLang = h.indexOf('</script>', ini);
  const pc = h.indexOf(`id: "${cap}"`, ini);
  const prox = h.indexOf('id: "cap', pc + 5);
  const pt = h.indexOf(`id: "${topico}"`, pc);
  if (pc < 0 || pc > fimLang || pt < 0 || (prox > 0 && pt > prox)) throw new Error(`${lang}: ${cap}/${topico} não encontrado`);
  const pb = h.indexOf('blocos: [', pt);
  return pb + 'blocos: '.length;
}
const ordem = [...itens].sort((a, b) => b.depois - a.depois);
let n = 0;
for (const it of ordem) for (const lang of ['pt', 'en']) {
  const bloco = it[lang];
  const abre = localizar(lang, it.cap, it.topico);
  const { fins, fecha } = elementos(h, abre);
  const trecho = h.slice(abre, fecha);
  const marca = bloco.tipo === 'animacao' ? `"id":"${bloco.id}"` : `"tipo":"${bloco.tipo}"`;
  if (trecho.includes(marca)) { console.log(`= ${lang} ${it.cap}/${it.topico}: ${bloco.id || bloco.tipo} já existe`); continue; }
  if (it.depois >= fins.length) throw new Error(`${lang} ${it.cap}/${it.topico}: só há ${fins.length} blocos`);
  const ind = (h.slice(abre + 1).match(/^\s*\n(\s*)/) || [, '            '])[1];
  const txt = JSON.stringify(bloco);
  if (it.depois < 0) h = h.slice(0, abre + 1) + `\n${ind}${txt},` + h.slice(abre + 1);
  else h = h.slice(0, fins[it.depois]) + `,\n${ind}${txt}` + h.slice(fins[it.depois]);
  n++; console.log(`+ ${lang} ${it.cap}/${it.topico}: ${bloco.id || bloco.tipo} depois do bloco ${it.depois}`);
}
fs.writeFileSync(arq, h);
console.log(`${n} blocos inseridos`);
