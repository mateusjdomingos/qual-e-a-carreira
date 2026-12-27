// Classificação do desafio diário de "Qual é a carreira?"
// Precisa de uma base de dados D1 ligada com o nome DB.
const SITE = 'https://mateusjdomingos.github.io/qual-e-a-carreira/';
const ORIGENS = ['https://mateusjdomingos.github.io'];
const BASE = [100, 150, 250];
const CUSTO = [[15, 25, 35], [20, 35, 50], [30, 50, 70]];
const MAX_DIA = 5000;
// Parte dos pontos conforme a percentagem de percurso em comum com a linha certa
const parte = p => p >= 95 ? 1 : p >= 85 ? 0.75 : p >= 70 ? 0.5 : 0;

let linhas = null, linhasEm = 0, tabela = false;
const memo = {};

// O mesmo sorteio que o jogo faz no navegador
const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(), 16777619); return h >>> 0; };
const rng = a => () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
function sorteio(dia, L) {
  const r = rng(hash('d-m-t-' + dia)), plan = [0, 0, 1, 1, 2], used = new Set(), out = [];
  for (let i = 4; i > 0; i--) { const j = r() * (i + 1) | 0; [plan[i], plan[j]] = [plan[j], plan[i]]; }
  for (let i = 0; i < 5; i++) { r(); const q = L.filter(l => l[2] == plan[i] && !used.has(l)), l = q[r() * q.length | 0]; used.add(l); out.push(l); }
  return out;
}
async function doDia(dia, env) {
  if (!linhas || Date.now() - linhasEm > 6e5) {
    const r = await fetch((env.SITE || SITE) + 'diario.json', { cf: { cacheTtl: 300 } });
    if (!r.ok) throw new Error('linhas');
    linhas = await r.json(); linhasEm = Date.now();
    for (const k in memo) delete memo[k];
  }
  return memo[dia] ??= sorteio(dia, linhas);
}
const lisboa = t => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon', year: 'numeric', month: '2-digit', day: '2-digit' }).format(t).replace(/-/g, '');
const aberto = dia => dia === lisboa(Date.now()) || dia === lisboa(Date.now() - 36e5 * 2);
const FEIO = /(caralh|foda|foder|puta|merda|cabr[aã]o|paneleir|nazi|hitler|nigg|fuck|cunt)/i;
function limpa(n) {
  n = String(n ?? '').normalize('NFC').replace(/[^\p{L}\p{N} ._-]/gu, '').replace(/\s+/g, ' ').trim();
  return n.length >= 2 && n.length <= 16 && !FEIO.test(n) ? n : null;
}
async function tabelaDe(env, dia, id) {
  const T = await env.DB.prepare('SELECT id,nome,pts,certas,dicas FROM resultados WHERE dia=? ORDER BY pts DESC,dicas ASC,ts ASC LIMIT 10').bind(dia).all();
  const n = await env.DB.prepare('SELECT COUNT(*) n FROM resultados WHERE dia=?').bind(dia).first('n');
  const e = id ? await env.DB.prepare('SELECT * FROM resultados WHERE dia=? AND id=?').bind(dia, id).first() : null;
  let eu = null;
  if (e) {
    const a = await env.DB.prepare('SELECT COUNT(*) n FROM resultados WHERE dia=?1 AND (pts>?2 OR (pts=?2 AND (dicas<?3 OR (dicas=?3 AND ts<?4))))').bind(dia, e.pts, e.dicas, e.ts).first('n');
    eu = { pos: a + 1, nome: e.nome, pts: e.pts, certas: e.certas, dicas: e.dicas };
  }
  return { dia, total: n, eu, top: T.results.map(({ id: i, ...r }) => ({ ...r, eu: !!id && i === id })) };
}
export default {
  async fetch(req, env) {
    const o = req.headers.get('Origin') || '', ok = ORIGENS.concat((env.ORIGENS_EXTRA || '').split(',').filter(Boolean)).includes(o);
    const H = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Vary': 'Origin' };
    if (ok) Object.assign(H, { 'Access-Control-Allow-Origin': o, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' });
    const R = (s, j) => new Response(j ? JSON.stringify(j) : null, { status: s, headers: H });
    if (req.method === 'OPTIONS') return R(204);
    if (req.method !== 'POST') return R(200, { ola: 'Classificação de "Qual é a carreira?"' });
    if (!ok) return R(403, { erro: 'Origem não autorizada.' });
    try {
      const t = await req.text(); if (t.length > 2000) return R(413, { erro: 'Pedido demasiado grande.' });
      let b; try { b = JSON.parse(t); } catch { return R(400, { erro: 'Pedido inválido.' }); }
      const dia = String(b.dia || ''), id = /^[0-9a-f-]{36}$/.test(b.id || '') ? b.id : null;
      if (!/^\d{8}$/.test(dia)) return R(400, { erro: 'Dia inválido.' });
      if (!tabela) { await env.DB.prepare('CREATE TABLE IF NOT EXISTS resultados (dia TEXT NOT NULL, id TEXT NOT NULL, nome TEXT NOT NULL, pts INTEGER NOT NULL, certas INTEGER NOT NULL, dicas INTEGER NOT NULL, ts INTEGER NOT NULL, PRIMARY KEY (dia, id))').run(); tabela = true; }
      const rota = new URL(req.url).pathname;
      if (rota === '/ver') return R(200, await tabelaDe(env, dia, id));
      if (rota !== '/entrar') return R(404, { erro: 'Não existe.' });
      if (!id) return R(400, { erro: 'Pedido inválido.' });
      if (!aberto(dia)) return R(400, { erro: 'O desafio desse dia já fechou.' });
      const nome = limpa(b.nome); if (!nome) return R(400, { erro: 'Escolhe outra alcunha, com 2 a 16 letras ou números.' });
      if (!Array.isArray(b.res) || b.res.length !== 5) return R(400, { erro: 'O desafio não está completo.' });
      const L = await doDia(dia, env); let pts = 0, certas = 0, dicas = 0;
      for (let i = 0; i < 5; i++) {
        const x = b.res[i], l = L[i]; if (!x || x.l !== l[0] + l[1]) return R(409, { erro: 'As linhas do jogo mudaram. Recarrega a página.' });
        const h = Math.max(0, Math.min(3, x.h | 0)), s = Math.max(0, Math.min(30, x.s | 0)); dicas += h;
        if (typeof x.k !== 'string') continue;
        const f = x.k === l[1] || l[3].includes(x.k) ? 1 : parte(Object.hasOwn(l[4] || {}, x.k) ? l[4][x.k] : 0);
        if (f === 1) certas++;
        pts += Math.round((BASE[l[2]] - CUSTO[l[2]].slice(0, h).reduce((a, c) => a + c, 0) + s * 2) * f);
      }
      if (await env.DB.prepare('SELECT COUNT(*) n FROM resultados WHERE dia=?').bind(dia).first('n') >= MAX_DIA) return R(429, { erro: 'A tabela de hoje está cheia.' });
      await env.DB.prepare('INSERT OR IGNORE INTO resultados (dia,id,nome,pts,certas,dicas,ts) VALUES (?,?,?,?,?,?,?)').bind(dia, id, nome, pts, certas, dicas, Date.now()).run();
      return R(200, await tabelaDe(env, dia, id));
    } catch (e) { return R(500, { erro: 'A classificação não respondeu. Tenta daqui a pouco.' }); }
  }
};
