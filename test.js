const calc = require('./model.js'), assert = require('assert');
for (const [name, total, years] of [['superforecasters', .01, 78], ['experts', .06, 78]])
  for (const natural of [14000, 87000]) {
    const r = calc({ total, years, natural, danger: 100 }), l = calc({ total, years, natural, danger: 1e9 });
    assert(Math.abs(l.ultimate - r.share) < 1e-9);
    if (isFinite(r.half)) assert(Math.abs(calc({ total, years, natural, danger: r.half }).ultimate - .5) < 1e-9);
    // seeded simulation of the two competing causes
    let s = 7, hit = 0, N = 200000; const u = () => (s = (s * 48271) % 2147483647) / 2147483647;
    for (let i = 0; i < N; i++) if (-Math.log(u()) / r.h < -Math.log(u()) / r.n) hit++;
    assert(Math.abs(hit / N - r.share) < .01);
    console.log(name, natural, 'share', (r.share * 100).toFixed(1) + '%', '100y', (r.ultimate * 100).toFixed(2) + '%', 'half', Math.round(r.half));
  }
console.log('ok');
