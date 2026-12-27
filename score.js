/* Cálculo de afinidad. Funciones puras: reciben respuestas y devuelven resultados.
   Cada bloque se puntúa para todas las profesiones, se tipifica y se combina con un peso. */
const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
const sdev = a => { const m = mean(a); return Math.sqrt(mean(a.map(x => (x - m) ** 2))); };
const zs = a => { const m = mean(a), s = sdev(a); return s < 1e-9 ? a.map(() => 0) : a.map(x => (x - m) / s); };
const corr = (a, b) => { const x = zs(a), y = zs(b); return mean(x.map((v, i) => v * y[i])); };
const WEIGHTS = { gustos: 50, habilidades: 18, caracter: 8, condiciones: 12, vida: 12 };

const riasec = i => TYPES.map((_, t) => mean(i.slice(t * 8, t * 8 + 8)));
const big5 = p => BIG.map((_, b) => mean(PERSONALITY.map(([t, s], i) => t === b ? (s > 0 ? p[i] : 6 - p[i]) : null).filter(x => x !== null)));
const lifeZ = o => { const d = [...o[2]].map(Number), l = o[11]; return { inc: (d[4] - 1.3) / .9, sta: (d[3] - 1.1) / .8, reg: (.7 - d[2]) / .75, fre: l[5] / 10, rem: (d[1] - .7) / .8, aut: (d[0] - .9) / .8, tra: (d[5] - .75) / .75, hel: l[0] / 10, cre: l[1] / 10, lea: l[2] / 10, lid: l[3] / 10, nat: l[4] / 10 }; };
const up = (z, t) => 1 / (1 + Math.exp(-4 * (z / 10 - t)));
const redOf = o => { const d = [...o[2]].map(Number), c = o[10], x = o[12]; return { nig: d[2] / 2, trv: d[5] / 2, dis: up(x[0], .9), hei: up(x[1], 1.2), phy: up(o[8][17], .9), wea: up(c[0], .9), sit: up(-c[1], .9), spk: up(c[9], .8), sel: up(x[2], 1.2), agg: up(x[3], 1), dan: up(c[11], .9), uns: d[3] ? 0 : 1 }; };
const PRE = OCC.map(o => ({ life: lifeZ(o), red: redOf(o) }));

/* r: {i:48 (1-5), a:41 (0-3), p:20 (1-5), k:20 (1-5), c:12 (-2..2), l:{12: 0-3}, red:[], lev:0-5} */
const score = (r, W = WEIGHTS) => {
  const H = riasec(r.i), B = big5(r.p), bm = mean(B), am = mean(r.a), as = sdev(r.a) || 1, au = r.a.map(x => (x - am) / as), km = mean(r.k), ku = r.k.map(x => .7 * (x - km) + .3 * (x - 3)), ln = Object.values(r.l), lm = Math.min(...ln);
  const raw = { h: [], a1: [], a2: [], k: [], b: [], c: [], l: [] };
  OCC.forEach((o, n) => {
    raw.h.push(sdev(H) ? corr(H, o[6]) : 0);
    raw.a1.push(corr(r.a, o[7]));
    let s = 0, w = 0; o[7].forEach((v, i) => { const q = Math.max(0, v - 35) ** 2; s += q * au[i]; w += q; }); raw.a2.push(w ? s / w : 0);
    s = w = 0; o[8].forEach((v, i) => { const q = Math.max(0, v / 10 + .3); s += q * ku[i]; w += q; }); raw.k.push(w ? s / w : 0);
    raw.b.push(B.reduce((t, x, i) => t + (.6 * (x - bm) + .4 * (x - 3)) * o[9][i] / 10, 0));
    raw.c.push(r.c.reduce((t, x, i) => t + x * o[10][i] / 10, 0));
    raw.l.push(LIFE.reduce((t, [k]) => t + (r.l[k] - lm) ** 1.5 * PRE[n].life[k], 0));
  });
  const Z = {}; for (const k in raw) Z[k] = zs(raw[k]);
  const g = zs(OCC.map((_, n) => .4 * Z.h[n] + .35 * Z.a1[n] + .25 * Z.a2[n])), parts = { gustos: g, habilidades: Z.k, caracter: Z.b, condiciones: Z.c, vida: Z.l }, tot = zs(OCC.map((_, n) => Object.keys(W).reduce((t, k) => t + W[k] * parts[k][n], 0)));
  return OCC.map((o, n) => {
    const over = Math.max(0, o[1] - r.lev), reds = r.red.filter(k => PRE[n].red[k] > .5), pen = r.red.reduce((t, k) => t + PRE[n].red[k] ** 2, 0) + .9 * over, z = tot[n] - pen;
    return { n, z, over, reds, fit: Math.round(100 / (1 + Math.exp(-(.1 + 1.05 * z)))), parts: Object.fromEntries(Object.keys(parts).map(k => [k, Math.round(100 / (1 + Math.exp(-1.15 * parts[k][n])))])) };
  }).sort((a, b) => b.z - a.z);
};
/* Lista con variedad: como máximo dos profesiones del mismo grupo entre las primeras */
const varied = (R, n = 10) => { const c = {}, out = []; for (const x of R) { const g = OCC[x.n][0].slice(0, 4); if ((c[g] = (c[g] || 0) + 1) <= 2) out.push(x); if (out.length === n) break; } return out; };
/* Cuántas veces sigue entre las primeras si algunas respuestas cambian un punto */
const stability = (r, W, reps = 120) => {
  const c = {}, j = (x, lo, hi) => Math.random() < .35 ? Math.max(lo, Math.min(hi, x + (Math.random() < .5 ? -1 : 1))) : x;
  for (let t = 0; t < reps; t++) { const q = { ...r, i: r.i.map(x => j(x, 1, 5)), a: r.a.map(x => j(x, 0, 3)), p: r.p.map(x => j(x, 1, 5)), k: r.k.map(x => j(x, 1, 5)), c: r.c.map(x => j(x, -2, 2)), l: Object.fromEntries(Object.entries(r.l).map(([k, x]) => [k, j(x, 0, 3)])) }; score(q, W).slice(0, 15).forEach(x => c[x.n] = (c[x.n] || 0) + 1); }
  return n => Math.round((c[n] || 0) / reps * 100);
};
/* Avisos sobre la calidad de las respuestas */
const quality = r => {
  const H = riasec(r.i), w = [], map = { R: [0, 1, 2, 3, 4, 5, 6, 7, 8], I: [9, 10, 11, 12, 13, 14, 15, 16], A: [17, 18, 19, 20, 21, 22, 23], S: [24, 25, 26, 27], E: [30, 31, 32, 37, 38, 39], C: [33, 34, 36] }, alt = TYPES.map(t => mean(map[t.k].map(i => r.a[i]))), c = sdev(H) && sdev(alt) ? corr(H, alt) : 0;
  const same = Math.max(...[1, 2, 3, 4, 5].map(v => r.i.filter(x => x === v).length)) / 48;
  if (same > .85) w.push('Has marcado casi lo mismo en todas las actividades. Repite esa parte usando toda la escala para que el resultado te distinga.');
  else if (Math.max(...H) - Math.min(...H) < .6) w.push('Tus intereses están muy repartidos: ningún tipo destaca con claridad. Es normal, sobre todo si aún has probado pocas cosas, y significa que tienes varias vocaciones posibles.');
  if (c < .25 && same <= .85) w.push('Lo que contestaste en actividades y en áreas no coincide del todo. Toma el resultado con más cautela y repasa esas dos partes.');
  return { level: w.length === 0 && c > .55 ? 'alta' : w.length > 1 || same > .85 ? 'baja' : 'media', warn: w, c };
};
