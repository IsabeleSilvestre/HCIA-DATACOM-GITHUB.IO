// Insere fragmentos antes dos marcadores /* @fim:secao */ de DADOS.pt / DADOS.en.
// Uso: node inserir.js <arquivo.html> <fragmento1.js> [fragmento2.js ...]
// Fragmento: linhas "//@pt:secao" ou "//@en:secao" seguidas do texto (itens terminando em vírgula).
const fs = require('fs');
const arq = process.argv[2];
let h = fs.readFileSync(arq, 'utf8');
for (const frag of process.argv.slice(3)) {
  const txt = fs.readFileSync(frag, 'utf8');
  const partes = txt.split(/^\/\/@(pt|en):([a-z]+)[^\n]*\n/m);
  for (let i = 1; i < partes.length; i += 3) {
    const lang = partes[i], secao = partes[i + 1], corpo = partes[i + 2].replace(/\s+$/, '');
    if (!corpo.trim()) continue;
    const ini = h.indexOf(`DADOS.${lang} = {`);
    const fim = h.indexOf('</script>', ini);
    const marca = `/* @fim:${secao} */`;
    const pos = h.indexOf(marca, ini);
    if (ini < 0 || pos < 0 || pos > fim) throw new Error(`marcador ${lang}:${secao} não encontrado (${frag})`);
    const iniLinha = h.lastIndexOf('\n', pos) + 1;
    const indent = h.slice(iniLinha, pos);
    h = h.slice(0, iniLinha) + corpo + '\n' + indent + h.slice(pos);
    console.log(`+ ${lang}:${secao} (${corpo.split('\n').length} linhas) de ${require('path').basename(frag)}`);
  }
}
fs.writeFileSync(arq, h);
