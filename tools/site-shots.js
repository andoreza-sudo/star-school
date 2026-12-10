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
  // site-hero2 (owner 2026-12-09: "you both learn from this and play a game all at the same time"): the end of a learning round with
  // the game time it earned (the real finish() and chest, as tools/shots.js finish)
  ['earn', 1, async p => {
    await p.evaluate(() => { start('math', NODES.math.findIndex(x => x.wi === 3)); G.score = G.n; G.done = G.n; finish(); });
    await p.click('#chest');
    await p.waitForSelector('#btns', { state: 'visible', timeout: 8000 });
    await p.waitForTimeout(5000);
  }],
  // site-hero2 option E (owner 2026-12-09: "it looks like it's an app for first graders"): lessons across the grades and subjects for the
  // hero's grid of tiles (Ava's grade changes per shot)
  ['g-pk-math', -1, async p => { await p.evaluate(() => start('math', NODES.math.findIndex(n => n.t == 'Count to 5'))); await p.waitForTimeout(1200); }],
  ['g-3-read', 3, async p => { await p.evaluate(() => partLoad('comp')); await p.evaluate(() => start('read', NODES.read.findIndex(n => n.t == 'Read a Story'))); await p.waitForTimeout(1200); }],
  ['g-5-sci', 5, async p => { await p.evaluate(() => start('disc', NODES.disc.findIndex(n => n.t == 'Earth & Space'))); await p.waitForTimeout(1200); }],
  ['g-es', 2, async p => { await p.evaluate(() => start('es', NODES.es.findIndex(n => n.t == 'Animals'))); await p.waitForTimeout(1200); }],
  ['g-6-math', 6, async p => { await p.evaluate(() => start('math', NODES.math.findIndex(n => n.t == 'Integers on a Line'))); await p.waitForTimeout(1200); }],
  ['pet', 1, async p => { await p.evaluate(() => { S.care = { food: 70, clean: 80, fun: 75, t: Date.now(), gift: '' }; care(); }); }],
  // owner 2026-12-09 ("pick a different app screenshot, the one you have is pretty bland"): more candidates for the home page's hero
  ['garden', 3, async p => { await p.evaluate(() => partLoad('petage')); await p.waitForFunction(() => typeof gdOpen == 'function', null, { timeout: 20000 }); await p.evaluate(() => gdOpen('home')); await p.waitForTimeout(1500); }],
  ['graph3', 3, async p => { await p.evaluate(() => start('math', NODES.math.findIndex(n => n.t == 'Bar Graphs'))); await p.waitForTimeout(1200); }],
  ['groups3', 3, async p => { await p.evaluate(() => start('math', NODES.math.findIndex(n => n.t == 'Equal Groups'))); await p.waitForTimeout(1200); }],
];

const PHONE = ['games']; // site-hero2 option C: the Game Room on a phone behind the lesson tablet

// the app's own pets (petSVG, 17-pets-svg.js) as standalone SVG files: every var(--...) colour resolved to its value, no classes,
// no animation. tools/site.py inlines them into the pages.
async function pets(browser) {
  const ctx = await browser.newContext({ viewport: { width: 800, height: 600 } });
  await ctx.route(/^(https?|wss?|ftp):/, r => r.abort());
  await ctx.addInitScript(([k, v]) => { try { localStorage.setItem(k, v); } catch (e) {} }, [SAVE_KEY, JSON.stringify(seed(1))]);
  const p = await ctx.newPage();
  await p.goto(INDEX_URL);
  await p.waitForSelector('#app *', { timeout: 10000 });
  for (const [kind, mood] of [['dragon', 'happy'], ['dino', 'happy'], ['bird', 'happy'], ['ocean', 'happy'], ['dragon', 'cheer']]) {
    const svg = await p.evaluate(([kind, mood]) => {
      const box = document.createElement('div');
      box.innerHTML = petSVG(kind, 2, mood, { age: 0, super: false });
      document.body.appendChild(box);
      const root = box.firstElementChild;
      root.querySelectorAll('*').forEach(el => {
        const cs = getComputedStyle(el);
        for (const a of ['fill', 'stroke', 'stop-color']) {
          const v = el.getAttribute(a);
          if (v && v.includes('var(')) el.setAttribute(a, a == 'stop-color' ? cs.stopColor : cs[a]);
        }
        const st = el.getAttribute('style');
        if (st && st.includes('var(')) el.removeAttribute('style');
        el.removeAttribute('class');
      });
      // hidden faces (react moods) are display:none by CSS: drop them
      box.querySelectorAll('[display="none"]').forEach(e => e.remove());
      root.removeAttribute('class');
      root.removeAttribute('style');
      root.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      const out = root.outerHTML;
      box.remove();
      return out;
    }, [kind, mood]);
    const file = path.join(OUT, 'pet-' + kind + (mood == 'happy' ? '' : '-' + mood) + '.svg');
    fs.writeFileSync(file, svg);
    console.log(file, svg.length + ' bytes');
  }
  await ctx.close();
}

// the Open Graph image (1200x630, what a shared link shows), made from the home page's hero (owner 2026-12-09): the site's cream header
// with the logo and the red "stop", then the dark sunset with the headline, the Game Room on a tablet and the train arriving below it.
// The picture layers are the site's own (site/img/a-*.svg, from tools/site.py), so run python3 tools/site.py first.
async function og(browser) {
  const f = n => 'file://' + path.join(ROOT, n);
  const icon = fs.readFileSync(path.join(ROOT, 'docs', 'brand', 'icon-small.svg'), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  const layer = n => `<img class="l" src="${f('site/img/' + n + '.svg')}">`;
  const page = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:A;font-weight:700;src:url(${f('tools/fonts/andika-latin-700-normal.woff2')})}
@font-face{font-family:A;font-weight:400;src:url(${f('tools/fonts/andika-latin-400-normal.woff2')})}
body{margin:0;width:1200px;height:630px;overflow:hidden;font-family:A;position:relative;background:#11142A}
.top{position:absolute;left:0;top:0;right:0;height:92px;background:#FFF9EF;display:flex;align-items:center;padding:0 56px;gap:14px;font-size:44px;font-weight:700;color:#1F2440}
.top svg{width:62px;height:62px}.top span{color:#C93030}
.sky{position:absolute;left:0;right:0;top:92px;bottom:0;overflow:hidden}
.l{position:absolute;left:0;bottom:0;width:1200px;height:692px}
.sky::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(17,20,42,.92),rgba(17,20,42,.88) 500px,rgba(17,20,42,.35) 640px,rgba(17,20,42,0) 760px)}
.c{position:absolute;left:56px;top:128px;width:610px;color:#FFF9EF;z-index:2}
h1{font-size:54px;line-height:1.08;margin:0 0 22px}
p{font-size:29px;line-height:1.3;margin:0 0 26px;color:#E4E7F5}
.k{display:flex;gap:12px;flex-wrap:wrap}.k b{border-radius:99px;padding:7px 18px;font-size:25px;border:2px solid rgba(255,249,239,.55);color:#FFF9EF}
.k b.g{background:#FFD23F;border-color:#FFD23F;color:#1F2440}
.t{position:absolute;left:690px;top:106px;width:460px;z-index:2;background:#1F2440;padding:12px;border-radius:24px;box-shadow:0 16px 36px rgba(0,0,0,.5)}
.t img{display:block;width:100%;border-radius:12px}
</style></head><body>
<div class="top">${icon}<div>Whistle<span>stop</span></div></div>
<div class="sky">${layer('a-scene')}${layer('a-train')}${layer('a-steam')}</div>
<div class="c"><h1>Your child learns first. Then they play.</h1><p>Math, reading, Spanish and science,<br><span style="white-space:nowrap">Pre-K</span> to 6th grade.</p>
<div class="k"><b class="g">Free to try</b><b>No ads</b><b>Works offline</b></div></div>
<div class="t"><img src="${f('tools/out/site-raw/games.png')}"></div></body></html>`;
  const file = path.join(OUT, 'og.html');
  fs.writeFileSync(file, page);
  const p = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await p.goto('file://' + file);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(OUT, 'og.png') });
  await p.close();
  console.log(path.join(OUT, 'og.png'));
}

async function run() {
  const names = process.argv.slice(2);
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const W = +(process.env.SITE_W || 1280), H = +(process.env.SITE_H || 800);
  // the tablet screens (1280x800), then a few on a phone (390x844, saved as phone-<name>.png) for the home page's phone frame
  const jobs = SCREENS.map(s => [s, s[0], W, H]).concat(SCREENS.filter(s => PHONE.includes(s[0])).map(s => [s, 'phone-' + s[0], 390, 844]));
  for (const [[name, grade, fn], file0, vw, vh] of jobs) {
    if (names.length && !names.includes(name) && !names.includes(file0)) continue;
    const ctx = await browser.newContext({ viewport: { width: vw, height: vh }, deviceScaleFactor: 2 });
    const errors = [];
    await ctx.route(/^(https?|wss?|ftp):/, r => r.abort());
    await ctx.addInitScript(([k, v]) => { try { localStorage.setItem(k, v); } catch (e) {} }, [SAVE_KEY, JSON.stringify(seed(grade))]);
    await ctx.addInitScript(pageInit);
    const p = await ctx.newPage();
    p.on('pageerror', e => errors.push(e.message));
    await p.goto(INDEX_URL);
    await p.waitForSelector('#app *', { timeout: 10000 });
    await p.evaluate(() => partLoad('bt').then(() => partLoad('bt2')).then(() => partLoad('hints'))).catch(() => {});
    await p.waitForTimeout(500);
    await lived(p);
    await fn(p);
    await settle(p);
    const file = path.join(OUT, file0 + '.png');
    await p.screenshot({ path: file });
    console.log(file, errors.length ? 'ERRORS ' + errors.join('; ') : '');
    await ctx.close();
  }
  if (!names.length || names.includes('pets')) await pets(browser);
  if (!names.length || names.includes('og')) await og(browser);
  await browser.close();
}
run().catch(e => { console.error(e); process.exit(1); });
