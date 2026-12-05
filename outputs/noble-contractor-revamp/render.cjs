// Renders each board in index.html to PNG. Usage: node render.cjs [scale]
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const scale = Number(process.argv[2] || 2);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1700, height: 1200 }, deviceScaleFactor: scale });
  await page.goto('file://' + path.join(__dirname, 'index.html'));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  for (const id of ['b-cover', 'b-logo', 'b-polo', 'b-longsleeve', 'b-banner', 'b-card']) {
    await page.locator('#' + id).screenshot({ path: path.join(__dirname, 'png', id.slice(2) + '.png') });
  }
  await browser.close();
})();
