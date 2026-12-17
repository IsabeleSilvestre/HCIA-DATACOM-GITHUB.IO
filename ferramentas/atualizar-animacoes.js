// Regrava no HTML o motor (animacoes/motor.js) e as cenas (animacoes/cenas.js) das animações dos resumos.
// Uso: node atualizar-animacoes.js <arquivo.html>   (as legendas ficam nos dados; ver inserir-blocos.js)
const fs = require('fs');
const path = require('path');
const arq = process.argv[2];
let h = fs.readFileSync(arq, 'utf8');
const ini = '/* ------------------------------------------------------------------ 5a. ÍCONES E ANIMAÇÕES DOS RESUMOS */';
const fim = '/* @fim:cenas */\n';
const a = h.indexOf(ini), b = h.indexOf(fim);
if (a < 0 || b < a) throw new Error('marcadores do motor/cenas não encontrados');
const novo = ['motor.js', 'cenas.js'].map(f => fs.readFileSync(path.join(__dirname, 'animacoes', f), 'utf8')).join('');
h = h.slice(0, a) + novo.slice(0, novo.lastIndexOf(fim) + fim.length) + h.slice(b + fim.length);
fs.writeFileSync(arq, h);
console.log('motor e cenas atualizados');
