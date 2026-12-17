// Gera os fragmentos //@pt:guias, //@en:guias, //@pt:fontes, //@en:fontes a partir das fontes bilíngues.
// Uso: node gerar-ensp.js saida.js fonte1.js [fonte2.js ...]
// Cada fonte exporta { fontes?: [...], guias: [...] }. Textos bilíngues: L(pt, en). Código: string comum.
const fs = require('fs');
const path = require('path');
global.L = (pt, en) => ({ __l: 1, pt, en });

function resolver(v, lang) {
  if (Array.isArray(v)) return v.map(x => resolver(x, lang));
  if (v && typeof v === 'object') {
    if (v.__l) return resolver(v[lang], lang);
    const o = {};
    for (const k of Object.keys(v)) o[k] = resolver(v[k], lang);
    return o;
  }
  return v;
}
const tpl = s => '`' + s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${') + '`';
function ser(v, ind, chave) {
  const pad = ' '.repeat(ind);
  if (typeof v === 'string') return chave === 'codigo' ? tpl(v) : JSON.stringify(v);
  if (typeof v !== 'object' || v === null) return JSON.stringify(v);
  if (Array.isArray(v)) {
    if (!v.length) return '[]';
    if (v.every(x => typeof x === 'string') && JSON.stringify(v).length < 110) return '[' + v.map(x => JSON.stringify(x)).join(', ') + ']';
    return '[\n' + v.map(x => pad + '  ' + ser(x, ind + 2)).join(',\n') + '\n' + pad + ']';
  }
  const ks = Object.keys(v);
  const curto = ks.every(k => typeof v[k] !== 'object' || v[k] === null) && !('codigo' in v) && JSON.stringify(v).length < 110;
  if (curto) return '{ ' + ks.map(k => `${k}: ${ser(v[k], ind, k)}`).join(', ') + ' }';
  return '{\n' + ks.map(k => `${pad}  ${k}: ${ser(v[k], ind + 2, k)}`).join(',\n') + '\n' + pad + '}';
}

const [saida, ...fontes] = process.argv.slice(2);
let guias = [], fontesRef = [];
for (const f of fontes) {
  const m = require(path.resolve(f));
  guias = guias.concat(m.guias || []);
  fontesRef = fontesRef.concat(m.fontes || []);
}
let out = '';
for (const lang of ['pt', 'en']) {
  if (fontesRef.length) out += `//@${lang}:fontes\n` + resolver(fontesRef, lang).map(x => '      ' + ser(x, 6) + ',').join('\n') + '\n';
  out += `//@${lang}:guias\n` + resolver(guias, lang).map(g => '      ' + ser(g, 6) + ',').join('\n') + '\n';
}
fs.writeFileSync(saida, out);
console.log(`${guias.length} guias, ${fontesRef.length} fontes → ${saida}`);
