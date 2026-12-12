// Recette visuelle/fonctionnelle : Replit (live) vs Hostinger (préprod)
const { chromium, webkit, firefox } = require('/opt/qa/node_modules/playwright');
const fs = require('fs');
const path = require('path');
const OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const cred = fs.readFileSync('/root/.jcd-preprod-credentials', 'utf8');
const PW = cred.match(/mot de passe: (.*)/)[1].trim();

const SITES = {
  replit: { url: 'https://jcdserrurier.fr/' },
  hostinger: { url: 'https://jcd-76-13-44-177.sslip.io/', auth: { username: 'jcd', password: PW } },
};
const VIEWPORTS = {
  desktop: { width: 1440, height: 900 },
  tablet: { width: 768, height: 1024, isMobile: true, hasTouch: true },
  mobile: { width: 390, height: 844, isMobile: true, hasTouch: true },
};

async function audit(browser, siteKey, vpKey) {
  const site = SITES[siteKey];
  const vp = VIEWPORTS[vpKey];
  const ctx = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    isMobile: !!vp.isMobile, hasTouch: !!vp.hasTouch,
    httpCredentials: site.auth, reducedMotion: 'no-preference',
  });
  const page = await ctx.newPage();
  const consoleErrors = [], failed = [], insecure = [], statuses = [];
  page.on('console', m => { if (m.type() === 'error') consoleErrors.push(m.text()); });
  page.on('pageerror', e => consoleErrors.push('pageerror: ' + e.message));
  page.on('requestfailed', r => failed.push(`${r.url()} ${r.failure()?.errorText}`));
  page.on('response', r => { if (r.status() >= 400) statuses.push(`${r.status()} ${r.url()}`); if (r.url().startsWith('http://')) insecure.push(r.url()); });
  const t0 = Date.now();
  await page.goto(site.url, { waitUntil: 'networkidle', timeout: 60000 });
  const loadMs = Date.now() - t0;
  // Défilement progressif pour déclencher les animations (framer-motion useInView)
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 400) { await page.evaluate(yy => window.scrollTo(0, yy), y); await page.waitForTimeout(120); }
  await page.waitForTimeout(1200);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(800);

  const info = await page.evaluate(() => {
    const q = s => Array.from(document.querySelectorAll(s));
    return {
      title: document.title,
      metaDesc: document.querySelector('meta[name=description]')?.content,
      robots: document.querySelector('meta[name=robots]')?.content,
      canonical: document.querySelector('link[rel=canonical]')?.href || null,
      og: q('meta[property^="og:"]').map(m => `${m.getAttribute('property')}=${m.content}`),
      headings: q('h1,h2,h3').map(e => `${e.tagName}: ${e.textContent.trim().replace(/\s+/g, ' ')}`),
      links: Array.from(new Set(q('a[href]').map(a => a.getAttribute('href')))).sort(),
      sections: q('section[id]').map(s => s.id),
      images: q('img').map(i => ({ src: i.currentSrc.replace(location.origin, ''), ok: i.complete && i.naturalWidth > 0 })),
      videos: q('video').map(v => ({ src: (v.currentSrc || v.src).replace(location.origin, ''), paused: v.paused, muted: v.muted, loop: v.loop, autoplay: v.autoplay, readyState: v.readyState, error: v.error?.code || null, dur: Math.round(v.duration || 0), w: v.videoWidth, hgt: v.videoHeight })),
      mixed: q('[src^="http:"],[href^="http:"]').map(e => e.outerHTML.slice(0, 80)),
      textLen: document.body.innerText.length,
      textHash: [...document.body.innerText].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7),
    };
  });

  // Vidéo : attendre et vérifier qu'elle progresse réellement (autoplay)
  const videoProgress = await page.evaluate(async () => {
    const v = document.querySelector('#presentation-video video');
    if (!v) return 'absente';
    v.scrollIntoView({ block: 'center' });
    const a = v.currentTime; await new Promise(r => setTimeout(r, 2500));
    return { t0: +a.toFixed(2), t1: +v.currentTime.toFixed(2), paused: v.paused };
  });

  // Menu mobile
  let mobileMenu = 'n/a';
  if (vpKey !== 'desktop') {
    await page.evaluate(() => window.scrollTo(0, 0));
    const btn = page.locator('header button').first();
    if (await btn.count()) {
      const before = await page.locator('a[href="#services"]:visible').count();
      await btn.click(); await page.waitForTimeout(700);
      const after = await page.locator('a[href="#services"]:visible').count();
      mobileMenu = { liensVisiblesAvant: before, apres: after };
      await page.screenshot({ path: `${OUT}/${siteKey}-${vpKey}-menu.png` });
      await btn.click(); await page.waitForTimeout(500);
    } else mobileMenu = 'bouton introuvable';
  }

  // Capture pleine page, vidéos masquées (images animées non comparables)
  await page.addStyleTag({ content: 'video{visibility:hidden !important} *{caret-color:transparent !important}' });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  const shot = `${OUT}/${siteKey}-${vpKey}.png`;
  await page.screenshot({ path: shot, fullPage: true, animations: 'disabled' });
  await ctx.close();
  return { loadMs, consoleErrors, failed, statuses, insecure, info, videoProgress, mobileMenu, shot };
}

async function pixelDiff(browser, a, b) {
  const page = await browser.newPage();
  const res = await page.evaluate(async ([da, db]) => {
    const load = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = src; });
    const [ia, ib] = await Promise.all([load(da), load(db)]);
    const w = Math.min(ia.width, ib.width), h = Math.min(ia.height, ib.height);
    const get = img => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.drawImage(img, 0, 0); return x.getImageData(0, 0, w, h).data; };
    const pa = get(ia), pb = get(ib); let diff = 0;
    for (let i = 0; i < pa.length; i += 4) if (Math.abs(pa[i] - pb[i]) + Math.abs(pa[i + 1] - pb[i + 1]) + Math.abs(pa[i + 2] - pb[i + 2]) > 30) diff++;
    return { sizeA: `${ia.width}x${ia.height}`, sizeB: `${ib.width}x${ib.height}`, diffPixels: diff, diffPct: +(100 * diff / (w * h)).toFixed(3) };
  }, ['data:image/png;base64,' + fs.readFileSync(a).toString('base64'), 'data:image/png;base64,' + fs.readFileSync(b).toString('base64')]);
  await page.close();
  return res;
}

(async () => {
  const report = {};
  const browser = await chromium.launch();
  for (const vp of Object.keys(VIEWPORTS)) {
    report[vp] = {};
    for (const s of Object.keys(SITES)) report[vp][s] = await audit(browser, s, vp);
    report[vp].diff = await pixelDiff(browser, report[vp].replit.shot, report[vp].hostinger.shot);
    const A = report[vp].replit.info, B = report[vp].hostinger.info;
    report[vp].sameContent = JSON.stringify({ ...A, images: A.images.map(i => i.src) }) === JSON.stringify({ ...B, images: B.images.map(i => i.src) });
  }
  // Compatibilité moteurs (préprod uniquement, desktop)
  report.engines = {};
  for (const [name, eng] of Object.entries({ firefox, webkit })) {
    try {
      const b = await eng.launch();
      const r = await audit(b, 'hostinger', 'desktop');
      report.engines[name] = { consoleErrors: r.consoleErrors, statuses: r.statuses, videos: r.info.videos, videoProgress: r.videoProgress };
      await b.close();
    } catch (e) { report.engines[name] = 'BLOCKED: ' + e.message.split('\n')[0]; }
  }
  await browser.close();
  fs.writeFileSync(`${OUT}/report.json`, JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
})();
