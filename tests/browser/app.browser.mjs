import { before, after, test } from 'node:test'
import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { preview } from 'vite'
import axe from 'axe-core'

let browser, server, url
before(async () => {
  server = await preview({ preview: { host: '127.0.0.1', port: 0, strictPort: true } })
  url = `http://127.0.0.1:${server.httpServer.address().port}/`
  browser = await chromium.launch()
})
after(async () => {
  await browser?.close()
  await server?.close()
})

async function open(t, width = 1440, options = {}) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, ...options })
  t.after(() => context.close())
  const page = await context.newPage()
  await page.goto(url)
  await page.evaluate(() => document.fonts.ready)
  return page
}

const near = (actual, expected, tolerance = 3) => assert.ok(Math.abs(actual - expected) <= tolerance, `Expected ${expected} ± ${tolerance}, got ${actual}`)

test('reference geometry at Figma desktop, tablet and mobile sizes', async t => {
  for (const [width, expected] of [[1440, [736, 176, 564, 440]], [768, [41, 354, 686, 456]], [375, [24, 463, 327, 588]]]) {
    const page = await open(t, width)
    const box = await page.locator('.calculator').boundingBox()
    for (const [i, value] of [box.x, box.y, box.width, box.height].entries()) near(value, expected[i], 3)
  }
})

test('no horizontal overflow, all local assets load at responsive widths', async t => {
  for (const width of [320, 375, 600, 768, 1024, 1050, 1440, 1920]) {
    const page = await open(t, width)
    const loaded = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > innerWidth,
      images: [...document.images].every(im => im.complete && im.naturalWidth > 0),
      font: document.fonts.check('600 24px Inter'),
    }))
    assert.deepEqual(loaded, { overflow: false, images: true, font: true }, `Width ${width}`)
    await page.getByRole('radio', { name: 'Imperial' }).check()
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false)
  }
})

test('keyboard selects imperial, tabs through all inputs, returns live result', async t => {
  const page = await open(t)
  await page.keyboard.press('Tab')
  assert.equal(await page.getByRole('radio', { name: 'Metric' }).evaluate(el => el === document.activeElement), true)
  await page.keyboard.press('ArrowRight')
  assert.equal(await page.getByRole('radio', { name: 'Imperial' }).isChecked(), true)
  for (const [name, value] of [['Height in feet', '6'], ['Height in inches', '0'], ['Weight in stones', '12'], ['Weight in pounds', '0']]) {
    await page.keyboard.press('Tab')
    const input = page.getByRole('textbox', { name })
    assert.equal(await input.evaluate(el => el === document.activeElement), true)
    await page.keyboard.type(value)
  }
  assert.match(await page.getByRole('status').innerText(), /22\.8/)
  await page.keyboard.press('Shift+Tab')
  assert.equal(await page.getByRole('textbox', { name: 'Weight in stones' }).evaluate(el => el === document.activeElement), true)
})

test('axe WCAG A/AA audit for initial, populated, and invalid measurement states', async t => {
  const page = await open(t, 375)
  await page.addScriptTag({ content: axe.source })
  const audit = async () => {
    const results = await page.evaluate(() => window.axe.run({ runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } }))
    assert.deepEqual(results.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) })), [])
  }
  await audit()
  await page.getByRole('textbox', { name: 'Height in centimeters' }).fill('180')
  await page.getByRole('textbox', { name: 'Weight in kilograms' }).fill('80')
  await audit()
  await page.getByRole('radio', { name: 'Imperial' }).check()
  await page.getByRole('textbox', { name: 'Height in inches' }).fill('12')
  await audit()
})

test('radio and measurement remain keyboard-operable in forced colors', async t => {
  const page = await open(t, 375, { forcedColors: 'active' })
  await page.keyboard.press('Tab')
  await page.keyboard.press('ArrowRight')
  assert.equal(await page.getByRole('radio', { name: 'Imperial' }).isChecked(), true)
  await page.keyboard.press('Tab')
  assert.equal(await page.getByRole('textbox', { name: 'Height in feet' }).evaluate(el => el === document.activeElement), true)
  assert.equal(await page.locator('.input-shell').first().evaluate(el => getComputedStyle(el).outlineStyle), 'solid')
})
