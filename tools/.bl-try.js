// scratch helper (not committed): open the app with ?blendwords=1, show each blend mode, screenshot
const { launch, openApp } = require('./lib/browser');
const OUT = process.argv[2];
(async () => {
  const browser = await launch();
  for (const [w, h] of [[1024, 600], [380, 780]]) {
    const a = await openApp(browser, { fixture: 'midway', width: w, height: h, http: true, scale: 2 }), pg = a.page;
    await pg.goto(pg.url().split('?')[0] + '?blendwords=1'); await pg.waitForSelector('#app *');
    await pg.waitForFunction(() => typeof BLF != 'undefined' && BLF === 1, null, { timeout: 20000 }).catch(() => {});
    const info = await pg.evaluate(() => ({ W1: BLEND_W1, blf: typeof BLF != 'undefined' && BLF, n: NODES.read.filter(n => n.sk == 'blend').map(n => n.lv + ':' + n.wid) }));
    console.log(w, JSON.stringify(info));
    for (const [lv, m] of [[1, 'b'], [2, 'c'], [3, 't'], [5, 'b'], [4, 'c']]) {
      const lab = await pg.evaluate(([lv, m]) => { S.grade = lv < 3 ? 0 : 1; for (let s = 1; s < 500; s++) { const q = genQ('blend', lv, s); if (q.blm == m) { G = newG({ sk: 'blend', mix: true, n: 1, pool: [q] }); next(); return q.label + ' ans=' + JSON.stringify(q.ans); } } return null; }, [lv, m]);
      await pg.waitForTimeout(1500);
      const fit = await pg.evaluate(() => { const o = []; if (document.documentElement.scrollWidth > document.documentElement.clientWidth) o.push('sideways'); for (const e of document.querySelectorAll('.ch, .ot, .os, .bl-hear')) { const r = e.getBoundingClientRect(); if (r.width && (r.width < 96 || r.height < 96)) o.push((e.className) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height)); if (r.bottom > innerHeight + 1) o.push('below ' + e.className); } for (const b of document.querySelectorAll('.ch .bl-box')) { const r = b.getBoundingClientRect(), c = b.closest('.ch').getBoundingClientRect(); if (r.left < c.left || r.right > c.right) o.push('box out'); } return o; });
      console.log(' ', lv, m, lab, fit.join('; '));
      await pg.screenshot({ path: OUT + '/on-' + w + '-' + lv + m + '.png' });
    }
    console.log('errors', a.errors, 'net', a.network);
    await a.ctx.close();
  }
  await browser.close();
})();
