/* ------------------------------------------------------------------ 5a. ÍCONES E ANIMAÇÕES DOS RESUMOS */
// Blocos de resumo:
//   { tipo: "icones", itens: [["switch", "Nome", "Descrição"], ...] }   legenda de ícones
//   { tipo: "animacao", id: "a-...", titulo: "...", passos: ["legenda do passo 1", ...] }
// O desenho de cada animação (dispositivos, ligações e o que se move em cada passo) fica em
// ANIMACOES[id]; as legendas ficam nos dados de cada idioma, uma por passo.
// Textos dentro do desenho que dependem do idioma usam { pt: '...', en: '...' }.
const ICONES = {
  pc: '<rect x="5" y="7" width="38" height="26" rx="3" fill="#3d4b5c"/><rect x="8" y="10" width="32" height="20" rx="1.5" fill="#9fd0ff"/><path d="M19 33h10l2 6H17z" fill="#3d4b5c"/><rect x="13" y="39" width="22" height="3" rx="1.5" fill="#3d4b5c"/>',
  notebook: '<rect x="9" y="10" width="30" height="21" rx="2.5" fill="#3d4b5c"/><rect x="12" y="13" width="24" height="15" rx="1" fill="#9fd0ff"/><path d="M4 33h40l-3 5H7z" fill="#3d4b5c"/>',
  servidor: '<rect x="11" y="3" width="26" height="42" rx="3" fill="#2a5d8f"/><rect x="15" y="9" width="18" height="5" rx="1" fill="#cfe6ff"/><rect x="15" y="18" width="18" height="5" rx="1" fill="#cfe6ff"/><rect x="15" y="27" width="18" height="5" rx="1" fill="#cfe6ff"/><circle cx="24" cy="39" r="2" fill="#7df0a8"/>',
  switch: '<rect x="2" y="2" width="44" height="44" rx="7" fill="#1d63b0"/><g fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 18h25M30 12l6 6-6 6"/><path d="M37 30H12M18 24l-6 6 6 6"/></g>',
  core: '<rect x="2" y="2" width="44" height="44" rx="7" fill="#1d63b0"/><g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M24 9v30M9 24h30"/><path d="M19 14l5-5 5 5M19 34l5 5 5-5M14 19l-5 5 5 5M34 19l5 5-5 5"/></g>',
  roteador: '<rect x="2" y="2" width="44" height="44" rx="7" fill="#1d63b0"/><path d="M24 8l16 16-16 16L8 24z" fill="none" stroke="#fff" stroke-width="2.8" stroke-linejoin="round"/><text x="24" y="29.5" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="15" fill="#fff">R</text>',
  firewall: '<rect x="2" y="2" width="44" height="44" rx="7" fill="#1d63b0"/><g fill="#f08a24"><rect x="25" y="9" width="8" height="6" rx="1"/><rect x="34" y="9" width="6" height="6" rx="1"/><rect x="25" y="17" width="4" height="6" rx="1"/><rect x="30" y="17" width="10" height="6" rx="1"/><rect x="25" y="25" width="8" height="6" rx="1"/><rect x="34" y="25" width="6" height="6" rx="1"/><rect x="25" y="33" width="4" height="6" rx="1"/><rect x="30" y="33" width="10" height="6" rx="1"/></g><g fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 16h11M15 12l4 4-4 4M8 32h11M15 28l4 4-4 4"/></g>',
  ap: '<rect x="2" y="2" width="44" height="44" rx="7" fill="#1d63b0"/><g fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><path d="M24 22l-6 18M24 22l6 18M20 34h8"/><path d="M17 15a9 9 0 0 0 0 12M31 15a9 9 0 0 1 0 12M12 11a15 15 0 0 0 0 20M36 11a15 15 0 0 1 0 20"/></g><circle cx="24" cy="21" r="3" fill="#fff"/>',
  wac: '<rect x="2" y="2" width="44" height="44" rx="7" fill="#1d63b0"/><g fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 15h15M20 11l4 4-4 4M9 24h15M20 20l4 4-4 4M9 33h15M20 29l4 4-4 4"/><path d="M30 10v28M36 13v22"/></g>',
  nuvem: '<path d="M14 38h22a9 9 0 0 0 1.5-17.9A12 12 0 0 0 14.6 17 10.5 10.5 0 0 0 14 38z" fill="#1d63b0"/><path d="M15 30h18" stroke="#9fd0ff" stroke-width="2.4" stroke-linecap="round"/>'
};
const NOMES_ICONE = Object.keys(ICONES);
let iconesInjetados = false;
function injetarIcones() {
  if (iconesInjetados) return; iconesInjetados = true;
  const d = document.createElement('div');
  d.innerHTML = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${NOMES_ICONE.map(k => `<symbol id="ic-${k}" viewBox="0 0 48 48">${ICONES[k]}</symbol>`).join('')}</defs></svg>`;
  document.body.prepend(d.firstChild);
}
const svgIcone = (k, tam = 44) => `<svg class="ic" width="${tam}" height="${tam}" viewBox="0 0 48 48" aria-hidden="true"><use href="#ic-${k}"/></svg>`;
const txtL = v => (v && typeof v === 'object') ? (v[idioma()] ?? v.pt) : (v ?? '');

const ANIMACOES = {}; // preenchido pela seção 5b (cenas)
const ANIM_INST = new Map();
let animSeq = 0;
const movimentoReduzido = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };

function renderIcones(b) {
  return `<div class="icones-grade">${b.itens.map(([k, nome, desc]) => `<div class="icone-item">${svgIcone(k, 48)}<div><strong>${nome}</strong>${desc ? `<span>${desc}</span>` : ''}</div></div>`).join('')}</div>`;
}

function renderAnimacao(b) {
  const def = ANIMACOES[b.id];
  if (!def) return '';
  const id = 'anim-' + (++animSeq);
  ANIM_INST.set(id, { def, passos: b.passos, i: 0, tocando: false, raf: null, timer: null });
  return `<figure class="anim" id="${id}">
    <figcaption class="anim-titulo"><span class="anim-selo">${t('anim.selo')}</span> ${esc(b.titulo || '')}</figcaption>
    <div class="anim-palco"><svg class="anim-svg" viewBox="0 0 ${def.w} ${def.h}" role="img" aria-label="${esc(b.titulo || '')}">${cenaEstatica(def)}<g class="anim-din"></g></svg></div>
    <div class="anim-paineis"></div>
    <div class="anim-legenda" aria-live="polite"></div>
    <div class="anim-ctrl">
      <button class="btn btn-peq" data-acao="anim-ini" data-anim="${id}" aria-label="${esc(t('anim.inicio'))}" title="${esc(t('anim.inicio'))}">⏮</button>
      <button class="btn btn-peq" data-acao="anim-ant" data-anim="${id}" aria-label="${esc(t('anim.anterior'))}" title="${esc(t('anim.anterior'))}">◀</button>
      <button class="btn btn-peq btn-primario anim-play" data-acao="anim-play" data-anim="${id}">${t('anim.tocar')}</button>
      <button class="btn btn-peq" data-acao="anim-prox" data-anim="${id}" aria-label="${esc(t('anim.proximo'))}" title="${esc(t('anim.proximo'))}">▶</button>
      <span class="anim-pontos"></span>
    </div>
  </figure>`;
}

// Geometria: centro de cada nó e pontos das ligações (com deslocamento para ligações paralelas)
function pontoNo(def, id) {
  if (id && typeof id === 'object') return { x: id.x, y: id.y };
  const n = def.nos[id]; return n ? { x: n.x, y: n.y } : null;
}
function deslocar(a, b, off) {
  if (!off) return [a, b];
  const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L * off, ny = dx / L * off;
  return [{ x: a.x + nx, y: a.y + ny }, { x: b.x + nx, y: b.y + ny }];
}
function chaveLink(l) { return `${l[0]}-${l[1]}${l[2]?.off ? '#' + l[2].off : ''}`; }

function cenaEstatica(def) {
  const zonas = (def.zonas || []).map(z => `<g class="anim-zona ${z.cls || ''}"><rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="12"/>${z.r ? `<text x="${z.x + 10}" y="${z.y + 18}">${esc(txtL(z.r))}</text>` : ''}</g>`).join('');
  const links = (def.links || []).map(l => {
    const [a, b] = deslocar(pontoNo(def, l[0]), pontoNo(def, l[1]), l[2]?.off);
    const o = l[2] || {};
    const mx = (a.x + b.x) / 2 + (o.rdx || 0), my = (a.y + b.y) / 2 + (o.rdy || -6);
    return `<g class="anim-link ${o.cls || ''}" data-link="${chaveLink(l)}"><line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"/>${o.r ? `<text class="anim-rot-link" x="${mx}" y="${my}" text-anchor="middle">${esc(txtL(o.r))}</text>` : ''}</g>`;
  }).join('');
  const nos = Object.entries(def.nos).map(([id, n]) => {
    const tam = n.tam || 44;
    return `<g class="anim-no" data-no="${id}"><use href="#ic-${n.ic}" x="${n.x - tam / 2}" y="${n.y - tam / 2}" width="${tam}" height="${tam}"/>
      ${n.r ? `<text class="anim-rot" x="${n.x + (n.rdx || 0)}" y="${n.y + tam / 2 + 15 + (n.rdy || 0)}" text-anchor="middle">${esc(txtL(n.r))}</text>` : ''}
      ${n.s ? `<text class="anim-sub" x="${n.x + (n.rdx || 0)}" y="${n.y + tam / 2 + 28 + (n.rdy || 0)}" text-anchor="middle">${esc(txtL(n.s))}</text>` : ''}</g>`;
  }).join('');
  return zonas + links + nos;
}

// Pacote: fila de "chips" (cabeçalhos e dados) desenhada em torno de (0,0)
function svgPacote(p) {
  const chips = (p.cab || []).map(c => Array.isArray(c) ? { t: txtL(c[0]), c: c[1] || '' } : { t: txtL(c), c: '' });
  const larg = chips.map(c => Math.max(22, c.t.length * 6.6 + 12));
  const total = larg.reduce((a, b) => a + b, 0);
  let x = -total / 2;
  const g = chips.map((c, i) => { const s = `<rect class="ch ${c.c}" x="${x}" y="-9" width="${larg[i]}" height="18" rx="4"/><text class="ch-t" x="${x + larg[i] / 2}" y="4" text-anchor="middle">${esc(c.t)}</text>`; x += larg[i]; return s; }).join('');
  return `<g class="anim-pac ${p.cls || ''}" data-mw="${(total / 2 + 4).toFixed(1)}" opacity="0">${g}</g>`;
}
// Rota: lista de nós (ou pontos {x, y}); "off" desloca a rota de dois pontos para uma ligação paralela
function rotaPontos(def, p) {
  const pts = p.rota.map(r => pontoNo(def, r));
  return (p.off && pts.length === 2) ? deslocar(pts[0], pts[1], p.off) : pts;
}
function posNaRota(pts, f, dy) {
  const seg = []; let L = 0;
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y); seg.push(d); L += d; }
  let s = f * L; const s0 = s;
  for (let i = 0; i < seg.length; i++) {
    if (s <= seg[i] || i === seg.length - 1) { const r = seg[i] ? Math.min(1, s / seg[i]) : 1; return { x: pts[i].x + (pts[i + 1].x - pts[i].x) * r, y: pts[i].y + (pts[i + 1].y - pts[i].y) * r + dy, L, s: s0 }; }
    s -= seg[i];
  }
  return { x: pts[0].x, y: pts[0].y + dy, L, s: 0 };
}

function marcaSvg(def, m) {
  const n = pontoNo(def, m.no); if (!n) return '';
  const x = n.x + (m.dx ?? 32), y = n.y + (m.dy ?? 4);
  if (m.t === 'x') return `<g class="anim-marca x ${m.fim ? 'fim' : ''}"><circle cx="${x}" cy="${y}" r="10"/><path d="M${x - 4} ${y - 4}l8 8M${x + 4} ${y - 4}l-8 8"/></g>`;
  if (m.t === 'ok') return `<g class="anim-marca ok ${m.fim ? 'fim' : ''}"><circle cx="${x}" cy="${y}" r="10"/><path d="M${x - 5} ${y}l3.5 3.5 6-7"/></g>`;
  const txt = txtL(m.v); const w = txt.length * 6.4 + 14;
  return `<g class="anim-marca nota ${m.cls || ''} ${m.fim ? 'fim' : ''}"><rect x="${x - w / 2}" y="${y - 11}" width="${w}" height="20" rx="6"/><text x="${x}" y="${y + 3}" text-anchor="middle">${esc(txt)}</text></g>`;
}

function painelHtml(p) {
  return `<div class="anim-painel"><div class="anim-painel-tit">${esc(txtL(p.titulo))}</div>
    <table><thead><tr>${p.cols.map(c => `<th>${esc(txtL(c))}</th>`).join('')}</tr></thead>
    <tbody>${p.linhas.length ? p.linhas.map((l, i) => `<tr class="${(p.novo || []).includes(i) ? 'novo' : ''}">${l.map(c => `<td>${esc(txtL(c))}</td>`).join('')}</tr>`).join('')
      : `<tr><td colspan="${p.cols.length}" class="muted">${t('anim.vazia')}</td></tr>`}</tbody></table></div>`;
}

function mostrarPasso(id, i, animar) {
  const inst = ANIM_INST.get(id); const fig = document.getElementById(id);
  if (!inst || !fig) return;
  const { def } = inst; const n = def.passos.length;
  inst.i = Math.max(0, Math.min(n - 1, i));
  cancelAnimationFrame(inst.raf); clearTimeout(inst.timer);
  const ps = def.passos[inst.i];
  fig.querySelectorAll('.anim-link').forEach(g => { g.classList.remove('bloq', 'falha', 'ativo', 'tunel', 'alerta'); });
  Object.entries(ps.links || {}).forEach(([k, est]) => fig.querySelector(`[data-link="${k}"]`)?.classList.add(...est.split(' ')));
  fig.querySelectorAll('.anim-no').forEach(g => g.classList.toggle('foco', (ps.foco || []).includes(g.dataset.no)));
  const din = fig.querySelector('.anim-din');
  const pacs = ps.pacotes || [];
  din.innerHTML = (ps.marcas || []).map(m => marcaSvg(def, m)).join('') + pacs.map(svgPacote).join('');
  fig.querySelector('.anim-paineis').innerHTML = (ps.paineis || []).map(painelHtml).join('');
  fig.querySelector('.anim-legenda').innerHTML = `<span class="anim-n">${t('anim.passo', inst.i + 1, n)}</span> ${inst.passos[inst.i] || ''}`;
  fig.querySelector('.anim-pontos').innerHTML = def.passos.map((_, k) => `<button class="${k === inst.i ? 'atual' : ''}" data-acao="anim-ir" data-anim="${id}" data-i="${k}" aria-label="${esc(t('anim.passo', k + 1, n))}"></button>`).join('');
  const play = fig.querySelector('.anim-play');
  play.textContent = inst.tocando ? t('anim.pausar') : (inst.i === n - 1 && inst.fimVisto ? t('anim.repetir') : t('anim.tocar'));
  const gs = [...din.querySelectorAll('.anim-pac')];
  const rotas = pacs.map(p => rotaPontos(def, p));
  const colocar = (k, f) => {
    const pos = posNaRota(rotas[k], f, pacs[k].dy ?? -18);
    const mw = Math.min(def.w / 2, Number(gs[k].getAttribute('data-mw')) || 0);  // o pacote não sai da área do desenho
    const x = Math.max(mw, Math.min(def.w - mw, pos.x));
    // perto de um dispositivo nas pontas da rota, o pacote sobe para não cobrir o ícone
    const r = pacs[k].rota, perto = Math.min(typeof r[0] === 'string' ? pos.s : 1e9, typeof r[r.length - 1] === 'string' ? pos.L - pos.s : 1e9);
    const y = pos.y - (pos.L && pacs[k].dy === undefined ? 20 * Math.max(0, 1 - perto / 40) : 0);
    gs[k].setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`); return pos.L;
  };
  const terminar = () => {
    gs.forEach((g, k) => { colocar(k, 1); g.setAttribute('opacity', pacs[k].some ? '0' : '1'); });
    din.querySelectorAll('.anim-marca.fim').forEach(m => m.classList.add('visivel'));
    if (inst.i === n - 1) inst.fimVisto = true;
    if (inst.tocando) {
      if (inst.i < n - 1) inst.timer = setTimeout(() => mostrarPasso(id, inst.i + 1, true), Math.max(1600, (inst.passos[inst.i] || '').length * 30));
      else { inst.tocando = false; play.textContent = t('anim.repetir'); }
    }
  };
  if (!animar || movimentoReduzido() || !gs.length) { terminar(); return; }
  const durs = pacs.map((p, k) => (p.dur || Math.max(900, colocar(k, 0) * 4.2)));
  const atrasos = pacs.map(p => p.atraso || 0);
  const fimTotal = Math.max(...durs.map((d, k) => d + atrasos[k]));
  const t0 = performance.now();
  const quadro = agora => {
    if (!document.getElementById(id)) return;
    const dt = agora - t0;
    gs.forEach((g, k) => {
      const f = Math.max(0, Math.min(1, (dt - atrasos[k]) / durs[k]));
      if (dt >= atrasos[k]) g.setAttribute('opacity', f >= 1 && pacs[k].some ? '0' : '1');
      colocar(k, f < 0.5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2);
    });
    if (dt < fimTotal) inst.raf = requestAnimationFrame(quadro); else terminar();
  };
  inst.raf = requestAnimationFrame(quadro);
}

function acaoAnimacao(acao, id, i) {
  const inst = ANIM_INST.get(id); if (!inst) return;
  const n = inst.def.passos.length;
  switch (acao) {
    case 'anim-play':
      if (inst.tocando) { inst.tocando = false; cancelAnimationFrame(inst.raf); clearTimeout(inst.timer); mostrarPasso(id, inst.i, false); return; }
      inst.tocando = true;
      mostrarPasso(id, inst.i === n - 1 && inst.fimVisto ? 0 : inst.i, true); return;
    case 'anim-prox': inst.tocando = false; mostrarPasso(id, inst.i + 1, true); return;
    case 'anim-ant': inst.tocando = false; mostrarPasso(id, inst.i - 1, true); return;
    case 'anim-ini': inst.tocando = false; inst.fimVisto = false; mostrarPasso(id, 0, false); return;
    case 'anim-ir': inst.tocando = false; mostrarPasso(id, i, true); return;
  }
}
// Chamada depois de cada render: prepara as animações recém-desenhadas e esquece as que saíram da tela
function iniciarAnimacoes() {
  injetarIcones();
  for (const [id, inst] of ANIM_INST) {
    const fig = document.getElementById(id);
    if (!fig) { cancelAnimationFrame(inst.raf); clearTimeout(inst.timer); ANIM_INST.delete(id); continue; }
    if (!fig.dataset.pronto) { fig.dataset.pronto = '1'; mostrarPasso(id, 0, false); }
  }
}

