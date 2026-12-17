const { JSDOM } = require(__dirname + '/node_modules/jsdom');
const fs = require('fs');
const html = fs.readFileSync(process.argv[2], 'utf8');
const erros = [];
const dom = new JSDOM(html, { runScripts: 'dangerously', url: 'https://x.test/', beforeParse(w) { w.console.error = (...a) => erros.push(a.join(' ')); w.scrollTo = () => {}; w.matchMedia = () => ({ matches: false, addEventListener() {}, addListener() {} }); } });
const w = dom.window;
const PT = /\b(não|são|também|você|configuração|interface de|comandos do|ligação|Ligação|endereço|então|está|porque|antes de)\b/;
for (const lang of ['pt', 'en']) {
  if (w.document.documentElement.lang.slice(0, 2) !== lang) w.document.querySelector('[data-acao="idioma"]').click();
  const guias = w.eval('DADOS')[lang].ensp.guias;
  let ok = 0;
  for (const g of guias) {
    w.location.hash = '#ensp/' + g.id; w.dispatchEvent(new w.HashChangeEvent('hashchange'));
    const txt = w.document.querySelector('#aba-ensp').textContent;
    if (!txt.includes(g.titulo)) erros.push(`${lang} ${g.id}: título não renderizado`);
    const passos = w.document.querySelectorAll('#aba-ensp .passo').length;
    if (passos !== g.passos.length) erros.push(`${lang} ${g.id}: ${passos}/${g.passos.length} passos`);
    if (lang === 'en') { const m = txt.match(PT); if (m) erros.push(`en ${g.id}: palavra PT "${m[0]}"`); }
    ok++;
  }
  console.log(lang, ok, 'guias renderizados');
}
console.log(erros.length ? erros.join('\n') : 'SEM ERROS');
