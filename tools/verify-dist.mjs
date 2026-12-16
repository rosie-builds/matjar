import puppeteer from 'puppeteer-core'
const BASE = process.argv[2] || 'http://localhost:5273/'
const withTimeout = (p, ms, tag) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout ' + tag)), ms))])
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2']
})
const page = await browser.newPage()
const errors = []
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
page.on('pageerror', e => errors.push('pageerror: ' + e.message))
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
await page.goto(BASE, { waitUntil: 'domcontentloaded' })
await new Promise(r => setTimeout(r, 2500))
const info = await page.evaluate(async () => {
  const reg = await navigator.serviceWorker.getRegistration()
  const man = document.querySelector('link[rel=manifest]')?.href
  const manJson = man ? await (await fetch(man)).json() : null
  return {
    sw: !!reg, swScope: reg?.scope || null, manifest: man,
    manifestName: manJson?.name, theme: manJson?.theme_color, display: manJson?.display,
    icons: manJson?.icons?.map(i => i.sizes), title: document.title,
    cards: document.querySelectorAll('.app-card, .row').length,
    bodyBg: getComputedStyle(document.body).backgroundColor
  }
})
await page.screenshot({ path: '/tmp/dist-home.png' })
let offlineOk = false
try {
  await page.setOfflineMode(true)
  await withTimeout(page.goto(BASE, { waitUntil: 'domcontentloaded' }), 8000, 'offline-goto')
  await new Promise(r => setTimeout(r, 1500))
  offlineOk = await page.evaluate(() => document.querySelectorAll('.app-card, .row').length > 0)
} catch (e) { errors.push('offline: ' + e.message) }
console.log(JSON.stringify({ ...info, offlineOk, errors }, null, 2))
await browser.close()
process.exit(0)
