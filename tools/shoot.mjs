// Screenshot harness: drives the built app in a real Chrome and captures states.
import puppeteer from 'puppeteer-core'
import fs from 'node:fs'

const BASE = process.argv[2] || 'http://localhost:5273/'
const OUT = process.argv[3] || '/downloads/appstore/shots'
const CHROME = '/usr/bin/google-chrome'
fs.mkdirSync(OUT, { recursive: true })

const sleep = ms => new Promise(r => setTimeout(r, ms))

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2']
})

async function fresh(clean = true) {
  const page = await browser.newPage()
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
  await page.goto(BASE, { waitUntil: 'networkidle0' })
  if (clean) {
    await page.evaluate(() => localStorage.clear())
    await page.reload({ waitUntil: 'networkidle0' })
  }
  await sleep(350)
  return page
}

async function shot(page, name) {
  await sleep(250)
  await page.screenshot({ path: `${OUT}/${name}.png` })
  console.log('shot', name)
}

async function clickText(page, text, sel = 'button') {
  const ok = await page.evaluate((text, sel) => {
    const el = [...document.querySelectorAll(sel)].find(e => (e.textContent || '').trim().includes(text))
    if (el) { el.click(); return true }
    return false
  }, text, sel)
  if (!ok) console.log('!! not found:', text)
  await sleep(350)
  return ok
}

async function openAppNamed(page, nm) {
  await page.evaluate((nm) => {
    const el = [...document.querySelectorAll('.card, .row')].find(c => c.textContent.includes(nm))
    if (el) el.click()
  }, nm)
  await sleep(550)
}

// home
let p = await fresh()
await shot(p, '01-home')
await p.evaluate(() => { const s = document.querySelector('.scroll'); s.scrollTop = 520 })
await shot(p, '02-home-scrolled')
await p.close()

// top charts
p = await fresh()
await clickText(p, 'Top charts')
await shot(p, '03-top-charts')
await p.close()

// categories
p = await fresh()
await clickText(p, 'Categories')
await shot(p, '04-categories')
await clickText(p, 'Business')
await shot(p, '05-category-filtered')
await p.close()

// detail
p = await fresh()
await openAppNamed(p, 'Quran')
await shot(p, '06-app-detail')
await p.evaluate(() => { const s = document.querySelector('.scroll'); s.scrollTop = 470 })
await shot(p, '07-detail-lower')
await p.close()

// search
p = await fresh()
await p.click('.searchpill')
await sleep(300)
await p.type('.searchpill input', 'cashier', { delay: 40 })
await sleep(600)
await shot(p, '08-search')
await p.close()

// search browse state
p = await fresh()
await p.click('.searchpill')
await sleep(400)
await shot(p, '09-search-browse')
await p.close()

// dark
p = await fresh()
await p.click('.avatar')
await sleep(300)
await clickText(p, 'Dark')
await clickText(p, 'Done')
await sleep(400)
await shot(p, '10-home-dark')
await openAppNamed(p, 'Tentacle')
await shot(p, '11-detail-dark')
await p.close()

// arabic
p = await fresh()
await p.click('.avatar')
await sleep(300)
await clickText(p, 'العربية')
await clickText(p, 'تم')
await sleep(400)
await shot(p, '12-home-ar')
await openAppNamed(p, 'القرآن')
await shot(p, '13-detail-ar')
await p.close()

// install flow
p = await fresh()
await p.evaluate(() => { const b = document.querySelector('.row .btn'); if (b) b.click() })
await sleep(700)
await shot(p, '14-install-progress')
await sleep(2600)
await shot(p, '15-installed')
await p.close()

// settings
p = await fresh()
await p.click('.avatar')
await sleep(400)
await shot(p, '16-settings')
await p.close()

// kids tab
p = await fresh()
await p.evaluate(() => { const n = document.querySelectorAll('.nav-item'); if (n[3]) n[3].click() })
await sleep(500)
await shot(p, '17-kids')
await p.close()

await browser.close()
console.log('done')
