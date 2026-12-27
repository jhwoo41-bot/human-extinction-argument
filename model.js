// Competing hazards: human-caused rate h, natural rate n (per year).
(function (g) {
  const rate = (p, years) => -Math.log(1 - p) / years;
  function calc({ total, years, natural, danger }) {
    const all = rate(total, years), n = 1 / natural, h = Math.max(0, all - n);
    const share = h / (h + n);
    const ultimate = share * (1 - Math.exp(-(h + n) * danger));
    // danger period needed for a >50% chance that humans end humanity
    const half = share > 0.5 ? -Math.log(1 - 0.5 / share) / (h + n) : Infinity;
    return { h, n, share, ultimate, half };
  }
  g.calc = calc;
  if (typeof module !== 'undefined') module.exports = calc;
})(typeof window !== 'undefined' ? window : globalThis);
