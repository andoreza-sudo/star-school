// Screenshots of the real app for the marketing website (site/, whistlestoplearning.com).
//   node tools/site-shots.js            all screens
//   node tools/site-shots.js map why    some screens
// Seeds a fictional child (Ava, grade 1; Pre-K for the Pre-K Home) from tools/fixtures/midway.json into the built app, drives it to a
// screen at a tablet size (1280x800) with deviceScaleFactor 2 and saves a PNG to tools/out/site-raw/. `python3 tools/site.py --img`
// then turns them into the compressed WebP files in site/img/ (and the Open Graph image). No audio plays; all network is blocked.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright-core');
const ROOT = path.join(__dirname, '..');
const INDEX_URL = 'file://' + path.join(ROOT, 'index.html');
const SAVE_KEY = 'starschool-v2';
const OUT = path.join(__dirname, 'out', 'site-raw');
const loadFixture = n => JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', n + '.json'), 'utf8'));

function seed(grade) {
  const s = loadFixture('midway');
  s.name = 'Ava'; s.grade = grade; s.stars = 142; s.coins = 120; s.petName = 'Sparky'; s.buddy = '';
  s.voice = false; s.sound = false; s.music = false;
  return s;
}
function pageInit() {
  window.gtime = () => { S.pt = { bank: 1200, day: today(), used: 0 }; };
}
const settle = async p => {
  await p.evaluate(() => document.fonts && document.fonts.ready);
  await p.waitForFunction(() => document.getAnimations().every(a => a.playState !== 'running' || !isFinite(a.effect.getComputedTiming().endTime)), null, { timeout: 8000 }).catch(() => {});
  await p.waitForTimeout(1200);
};
const lived = async p => {
  await p.evaluate(() => {
    const count = { read: 9, es: 5, disc: 3 };
    for (const k of Object.keys(PATHS)) {
      const n = k == 'math' ? NODES.math.findIndex(x => x.wi === 3) + 3 : count[k];
      for (let i = 0; i < n && i < NODES[k].length; i++) if (getSt(k, i) < 2) setSt(k, i, 2 + (i % 2));
    }
    save();
  });
};
const teach = async p => {
  await p.evaluate(() => partsLoad(['teach', 'teach12']));
  await p.waitForFunction(() => typeof LS_DRAFTED != 'undefined', null, { timeout: 30000 });
};

// name, grade, run(page)
const SCREENS = [
  ['map', 1, async p => { await p.evaluate(() => pathMap('math', NODES.math.findIndex(x => x.wi === 3) >= 0 ? 3 : 0)); }],
  ['lesson', 1, async p => {
    await teach(p);
    await p.evaluate(() => { S.know = {}; LS.WAKE = 400; LS.st = LS.make('add3', { seed: 3, day: lsDay(), learn: 1, rem: ['add2'] }); LS.show(); });
    await p.waitForTimeout(1500);
  }],
  // a wrong answer: the hint for that mistake, with its picture
  ['why', 1, async p => {
    await p.evaluate(() => partLoad('hints'));
    await p.waitForFunction(() => typeof HINTW != 'undefined', null, { timeout: 20000 });
    const got = await p.evaluate(() => {
      // a two-digit take-away with a trade, answered the way children often get it wrong (the small digit from the big one)
      // a take-away with a picture hint (blocks), answered by adding: the line for that mistake above the picture
      for (const [sk, lv] of [['sub', 1], ['sub', 2], ['miss', 1], ['add', 1]]) for (let s = 1; s < 300; s++) {
        const q = genQ(sk, lv, s);
        if (!q.hint || q.hint.k != 'blocks' || q.choices || q.hint.a == q.hint.b || !q.hint.b || q.hint.a < 7) continue;
        const m = hmPredict(q).find(x => x.c == 'op' || x.c == 'tot'); if (!m) continue;
        G = newG({ sk, lv, n: 10, pool: [q] }); next();
        check(String(m.v));
        if (G.hm) return q.label + ' -> ' + m.v + ' (' + G.hm + ')';
      }
      return 'none';
    });
    console.log('why:', got);
    await p.waitForTimeout(1500);
  }],
  ['games', 1, async p => { await p.evaluate(() => { gtime(); gameRoom(); }); await p.waitForTimeout(800); }],
  ['prek', -1, async p => { await p.evaluate(() => home(true)); await p.waitForTimeout(1500); }],
  ['read', 1, async p => {
    await p.evaluate(() => start('read', NODES.read.findIndex(n => n.sk == 'pic'))); await p.waitForTimeout(800);
  }],
  ['report', 1, async p => {
    await p.evaluate(async () => {
      await partLoad('gate');
      // a lived-in week, as tools/shots.js reportDemo
      const n = STRK.idx(today()), k = d => STRK.key(n - d), mins = [0, 12, 9, 0, 15, 6, 20, 8, 0, 14, 10, 5, 18, 11];
      S.log = mins.map((m, i) => ({ d: k(13 - i), sec: m * 60, rounds: m ? Math.ceil(m / 6) : 0, q: m * 2, ok: Math.round(m * 1.6), by: m ? { math: m * 40, read: m * 20 } : {} })).filter(e => e.sec);
      S.mast = {};
      for (const p of ['math', 'read']) mastStops(p).slice(0, 12).forEach((s, j) => {
        S.mast[s.nid] = j < 3 ? { n: 30, p: .95, ms: 5000, d: 3, last: n, md: n - j * 2 - 1 } : j < 5 ? { n: 14, p: .4, ms: 9000, d: 2, last: n, md: -1 }
          : j < 8 ? { n: 14, p: .8, ms: 7000, d: 2, last: n - 1, md: -1 } : { n: 4, p: .5, ms: 7000, d: 1, last: n - 2, md: -1 };
      });
      S.prog = S.prog || {}; S.prog.sub = { lv: 1, r: 3, c: 5, t: 12, miss: { '8 − 3': { n: 2, tot: 4, q: { sk: 'sub', lv: 1, label: '8 − 3' } }, '9 − 4': { n: 1, tot: 2, q: { sk: 'sub', lv: 1, label: '9 − 4' } } } };
      S.streak = { best: 9, rw: 0, days: { [k(0)]: 1, [k(1)]: 1, [k(2)]: 1, [k(3)]: 1 } };
      report();
    });
    await p.waitForTimeout(1500);
  }],
  ['hill', 1, async p => { await p.evaluate(() => { gtime(); gameRoom(); }); await p.waitForTimeout(500); await p.evaluate(() => hcStart('meadow')); await p.waitForTimeout(2500); }],
  ['pet', 1, async p => { await p.evaluate(() => { S.care = { food: 70, clean: 80, fun: 75, t: Date.now(), gift: '' }; care(); }); }],
];

async function run() {
  const names = process.argv.slice(2);
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const W = +(process.env.SITE_W || 1280), H = +(process.env.SITE_H || 800);
  for (const [name, grade, fn] of SCREENS) {
    if (names.length && !names.includes(name)) continue;
    const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
    const errors = [];
    await ctx.route(/^(https?|wss?|ftp):/, r => r.abort());
    await ctx.addInitScript(([k, v]) => { try { localStorage.setItem(k, v); } catch (e) {} }, [SAVE_KEY, JSON.stringify(seed(grade))]);
    await ctx.addInitScript(pageInit);
    const p = await ctx.newPage();
    p.on('pageerror', e => errors.push(e.message));
    await p.goto(INDEX_URL);
    await p.waitForSelector('#app *', { timeout: 10000 });
    await p.evaluate(() => partLoad('bt').then(() => partLoad('hints'))).catch(() => {});
    await p.waitForTimeout(500);
    await lived(p);
    await fn(p);
    await settle(p);
    const file = path.join(OUT, name + '.png');
    await p.screenshot({ path: file });
    console.log(file, errors.length ? 'ERRORS ' + errors.join('; ') : '');
    await ctx.close();
  }
  await browser.close();
}
run().catch(e => { console.error(e); process.exit(1); });
