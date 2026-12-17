const fs=require('fs');const h=fs.readFileSync(process.argv[2],'utf8');const ss=[...h.matchAll(/<script>\n([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const D=new Function(ss[0]+ss[1]+ss[2]+';return DADOS;')();const c=D.en.capitulos.find(c=>c.id===process.argv[3]);
c.topicos.forEach(t=>t.blocos.filter(b=>b.tipo==='codigo').forEach(b=>{if(new RegExp(process.argv[4]).test(b.codigo))console.log('---',b.titulo+'\n'+b.codigo)}));
