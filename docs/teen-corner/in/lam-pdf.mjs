// Làm lại ba file PDF từ HTML: node docs/teen-corner/in/lam-pdf.mjs
// Cần Playwright có sẵn trong repo và mạng để tải font.
import { chromium } from '@playwright/test';
const o = new URL('./', import.meta.url);
const browser = await chromium.launch();
await Promise.all(['chan-de-ban', 'phieu-xem-choi', 'dem-moi-ngay'].map(async (ten) => {
  const page = await browser.newPage();
  await page.goto(new URL(`${ten}.html`, o).href, { waitUntil: 'networkidle' });
  const loi = await page.evaluate(async () => {
    await document.fonts.ready;
    const loi = [];
    if (![...document.fonts].some((f) => f.status === 'loaded')) loi.push('chưa tải được font');
    for (const i of document.images) if (!i.naturalWidth) loi.push(`thiếu hình ${i.src}`);
    if (document.body.scrollHeight > document.body.clientHeight + 1) loi.push('nội dung dài hơn một trang');
    return loi;
  });
  if (loi.length) throw new Error(`${ten}: ${loi.join(', ')}`);
  await page.pdf({ path: new URL(`${ten}.pdf`, o).pathname, preferCSSPageSize: true, printBackground: true });
  console.log(`${ten}.pdf`);
}));
await browser.close();
