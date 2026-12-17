// Gera os dados das abas Simulado e Mock a partir de ferramentas/provas/*.js.
// Uso (na pasta hcia-datacom):
//   node ferramentas/gerar-provas.js hcia-datacom-v2-estudos.html frag/provas.js
// 1. Escreve o fragmento bilíngue (seções simulado e mock) em <saida>; insira com inserir.js.
//    (só na primeira vez ou para questões novas: o fragmento traz TODAS as questões)
//    Para gerar só algumas: --ids sim-175,sim-176
// 2. Recorta as figuras das capturas (material/simulado e material/mock) com Python/PIL e
//    regrava o bloco DADOS.figuras no primeiro <script> do HTML (entre @inicio:figuras e
//    @fim:figuras). Esse passo pode ser repetido à vontade.
// Formato das fontes: { id, cap, topico, tipo, correta, gab, fig:[arquivo,x0,y0,x1,y1],
//   en:{e,o,x}, pt:{e,o,x} }  (lacuna: c:[respostas] em cada idioma; gab true = gabarito
//   visível na captura, false = definido pelo conteúdo do material)
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');

const [arqHtml, saida] = process.argv.slice(2);
const filtro = (process.argv.find((a, i) => process.argv[i - 1] === '--ids') || '').split(',').filter(Boolean);
if (!arqHtml || !saida) { console.log('uso: node gerar-provas.js <arquivo.html> <fragmento-saida.js> [--ids a,b]'); process.exit(1); }
const raiz = path.resolve(path.dirname(arqHtml));
const dir = path.join(__dirname, 'provas');
const lista = pref => fs.readdirSync(dir).filter(f => new RegExp(`^${pref}\\d+\\.js$`).test(f)).sort()
  .flatMap(f => require(path.join(dir, f)));
const PROVAS = { simulado: lista('sim'), mock: lista('mock') };
const PASTA = { simulado: 'simulado', mock: 'mock' };
const FONTE = {
  pt: { true: 'Gabarito da captura', false: 'Gabarito conferido no material' },
  en: { true: 'Answer key from the screenshot', false: 'Answer checked against the material' }
};

// ---------- 1. fragmento
const J = v => JSON.stringify(v);
function item(q, l) {
  const d = q[l];
  const campos = [`id: ${J(q.id)}`, `cap: ${J(q.cap)}`, `topico: ${J(q.topico)}`, `tipo: ${J(q.tipo)}`];
  const linhas = [`      { ${campos.join(', ')},`, `        enunciado: ${J(d.e)},`];
  if (q.tipo === 'unica' || q.tipo === 'multipla') linhas.push(`        opcoes: ${J(d.o)},`);
  linhas.push(`        correta: ${J(q.tipo === 'lacuna' ? d.c : q.correta)},`);
  linhas.push(`        explicacao: ${J(d.x)},`);
  linhas.push(`        fonte: ${J(FONTE[l][q.gab])}, gabaritoVisivel: ${q.gab}${q.fig ? ', figura: true' : ''} },`);
  return linhas.join('\n');
}
let frag = '';
for (const prova of ['simulado', 'mock']) {
  const qs = PROVAS[prova].filter(q => !filtro.length || filtro.includes(q.id));
  for (const l of ['pt', 'en']) frag += `//@${l}:${prova}\n${qs.map(q => item(q, l)).join('\n')}\n`;
}
fs.writeFileSync(saida, frag);
console.log(`fragmento: ${saida} (simulado ${PROVAS.simulado.length}, mock ${PROVAS.mock.length})`);

// ---------- 2. figuras
const cortes = [];
for (const prova of ['simulado', 'mock']) for (const q of PROVAS[prova]) if (q.fig) {
  const [arq, ...caixa] = q.fig;
  cortes.push([q.id, path.join(raiz, 'material', PASTA[prova], `Captura de tela 2026-12-17 ${arq}.png`), caixa]);
}
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'provas-'));
const py = path.join(tmp, 'cortar.py'), entrada = path.join(tmp, 'cortes.json');
fs.writeFileSync(entrada, JSON.stringify(cortes));
fs.writeFileSync(py, `
import sys, json, io, base64
from PIL import Image
saida = {}
for id_, arq, caixa in json.load(open(sys.argv[1], encoding='utf-8')):
    im = Image.open(arq).convert('RGB').crop(tuple(caixa))
    buf = io.BytesIO(); im.save(buf, 'WEBP', quality=82, method=6)
    saida[id_] = 'data:image/webp;base64,' + base64.b64encode(buf.getvalue()).decode()
sys.stdout.write(json.dumps(saida))
`);
const figs = JSON.parse(execFileSync('python', ['-I', py, entrada], { maxBuffer: 64 << 20 }).toString());
fs.rmSync(tmp, { recursive: true, force: true });

let h = fs.readFileSync(arqHtml, 'utf8');
const ini = '/* @inicio:figuras */', fim = '/* @fim:figuras */';
const bloco = `${ini}\n// Figuras das questões das abas Simulado e Mock, recortadas das capturas em material/.\n// Geradas por ferramentas/gerar-provas.js: não edite à mão.\nDADOS.figuras = {\n${Object.entries(figs).map(([k, v]) => `  ${J(k)}: ${J(v)}`).join(',\n')}\n};\n${fim}`;
const a = h.indexOf(ini), b = h.indexOf(fim);
if (a >= 0 && b > a) h = h.slice(0, a) + bloco + h.slice(b + fim.length);
else {
  const fimScript0 = h.indexOf('</script>');
  h = h.slice(0, fimScript0) + bloco + '\n' + h.slice(fimScript0);
}
fs.writeFileSync(arqHtml, h);
console.log(`figuras: ${Object.keys(figs).length} gravadas em DADOS.figuras (${Math.round(Object.values(figs).join('').length / 1024)} KB)`);
