import fs from 'fs/promises';
import path from 'path';
import { chromium } from 'playwright';

const rootDir = path.resolve('.');
const outputDir = path.resolve('./output');
await fs.mkdir(outputDir, { recursive: true });

const entries = await fs.readdir(rootDir, { withFileTypes: true });
const htmlFiles = entries
  .filter((e) => e.isFile() && e.name.toLowerCase().endsWith('.html'))
  .map((e) => e.name)
  .sort();

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1280, height: 720 },
  deviceScaleFactor: 2,
});

try {
  for (const file of htmlFiles) {
    const baseName = path.parse(file).name;
    const filePath = path.join(rootDir, file);
    const page = await context.newPage();

    try {
      await page.goto('file://' + filePath, {
        waitUntil: 'networkidle',
        timeout: 30000,
      });
      await page.evaluate(() => document.fonts.ready);

      await page.screenshot({
        path: path.join(outputDir, `${baseName}.jpg`),
        type: 'jpeg',
        quality: 90,
        fullPage: true,
      });

      console.log(`OK: ${file} -> ${baseName}.jpg`);
    } catch (err) {
      console.error(`GAGAL: ${file} -> ${err.message}`);
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
