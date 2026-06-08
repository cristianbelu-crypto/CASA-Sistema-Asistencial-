import { chromium } from 'playwright';
import * as fs from 'fs';

const BASE = 'https://www.casa.org.ar';
const REPORT = [];

async function discoverLinks(page) {
  return await page.evaluate((base) => {
    const origin = new URL(base).origin;
    const links = Array.from(document.querySelectorAll('a[href]'))
      .map(a => ({ href: a.href, text: a.innerText.trim().substring(0, 60) }))
      .filter(l => {
        try {
          const u = new URL(l.href);
          return u.origin === origin
            && !l.href.includes('#')
            && !l.href.match(/\.(pdf|jpg|jpeg|png|gif|zip|doc|docx|xls|xlsx)$/i);
        } catch { return false; }
      });
    const unique = {};
    links.forEach(l => { if (!unique[l.href]) unique[l.href] = l.text; });
    return Object.entries(unique).map(([href, text]) => ({ href, text }));
  }, BASE);
}

async function analyzePage(browser, url, label) {
  const page = await browser.newPage();
  const result = { url, label, ok: false };

  try {
    const resp = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 25000 });
    result.status = resp ? resp.status() : 'unknown';
    result.title = await page.title();

    const data = await page.evaluate(() => {
      const headings = Array.from(document.querySelectorAll('h1, h2, h3'))
        .map(h => ({ level: h.tagName, text: h.innerText.trim() }))
        .filter(h => h.text.length > 0)
        .slice(0, 10);

      const text = document.body.innerText.replace(/\s+/g, ' ').trim();
      const meta = {};
      document.querySelectorAll('meta').forEach(t => {
        const n = t.getAttribute('name') || t.getAttribute('property');
        const c = t.getAttribute('content');
        if (n && c) meta[n] = c;
      });

      const images = document.querySelectorAll('img');
      const imagesNoAlt = Array.from(images).filter(i => !i.alt || i.alt.trim() === '').length;
      const forms = document.querySelectorAll('form').length;
      const buttons = document.querySelectorAll('button').length;
      const iframes = Array.from(document.querySelectorAll('iframe')).map(i => i.src).filter(s => s);

      return {
        headings,
        textLength: text.length,
        textPreview: text.substring(0, 350),
        description: meta['description'] || null,
        ogTitle: meta['og:title'] || null,
        h1Count: document.querySelectorAll('h1').length,
        imagesTotal: images.length,
        imagesNoAlt,
        forms,
        buttons,
        iframes
      };
    });

    Object.assign(result, data);
    result.ok = true;
  } catch (e) {
    result.error = e.message.substring(0, 100);
  } finally {
    await page.close();
  }
  return result;
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const homePage = await browser.newPage();

  console.log('Descubriendo enlaces internos en home...');
  await homePage.goto(BASE, { waitUntil: 'networkidle', timeout: 30000 });
  const links = await discoverLinks(homePage);
  await homePage.close();

  console.log(`Encontrados ${links.length} enlaces internos únicos`);

  // Limit to first 25 internal pages to keep analysis focused
  const targets = links.slice(0, 25);

  console.log(`\nAnalizando ${targets.length} páginas internas...\n`);

  for (let i = 0; i < targets.length; i++) {
    const { href, text } = targets[i];
    const label = text || `(página ${i + 1})`;
    process.stdout.write(`[${i + 1}/${targets.length}] ${label.substring(0, 40).padEnd(40)} `);
    const r = await analyzePage(browser, href, label);
    REPORT.push(r);
    console.log(r.ok ? `✓ ${r.title?.substring(0, 50)}` : `✗ ${r.error || 'fail'}`);
  }

  await browser.close();

  // Print structured report
  console.log('\n\n========================================');
  console.log('REPORTE DETALLADO POR PÁGINA');
  console.log('========================================\n');

  REPORT.forEach((r, i) => {
    console.log(`\n--- [${i + 1}] ${r.label} ---`);
    console.log(`URL: ${r.url}`);
    if (!r.ok) {
      console.log(`ERROR: ${r.error}`);
      return;
    }
    console.log(`Status: ${r.status} | Título: ${r.title}`);
    console.log(`H1s: ${r.h1Count} | Encabezados: ${r.headings.length} | Texto: ${r.textLength} chars`);
    console.log(`Meta description: ${r.description ? '✓ (' + r.description.substring(0, 80) + ')' : '✗ AUSENTE'}`);
    console.log(`Open Graph: ${r.ogTitle ? '✓' : '✗ ausente'}`);
    console.log(`Imágenes: ${r.imagesTotal} (sin alt: ${r.imagesNoAlt})`);
    console.log(`Formularios: ${r.forms} | Botones: ${r.buttons} | Iframes: ${r.iframes.length}`);
    if (r.headings.length > 0) {
      console.log('Encabezados principales:');
      r.headings.slice(0, 5).forEach(h => {
        console.log(`  ${h.level}: ${h.text.substring(0, 70)}`);
      });
    }
    if (r.iframes.length > 0) {
      console.log('Iframes embebidos:');
      r.iframes.slice(0, 3).forEach(s => console.log(`  - ${s.substring(0, 80)}`));
    }
  });

  // Summary
  console.log('\n\n========================================');
  console.log('RESUMEN AGREGADO');
  console.log('========================================');
  const ok = REPORT.filter(r => r.ok);
  const errors = REPORT.filter(r => !r.ok);
  const noDesc = ok.filter(r => !r.description);
  const noH1 = ok.filter(r => r.h1Count === 0);
  const noOg = ok.filter(r => !r.ogTitle);
  const totalImgs = ok.reduce((s, r) => s + (r.imagesTotal || 0), 0);
  const totalNoAlt = ok.reduce((s, r) => s + (r.imagesNoAlt || 0), 0);

  console.log(`Páginas analizadas: ${REPORT.length}`);
  console.log(`Exitosas: ${ok.length} | Errores: ${errors.length}`);
  console.log(`Sin meta description: ${noDesc.length}/${ok.length}`);
  console.log(`Sin H1: ${noH1.length}/${ok.length}`);
  console.log(`Sin Open Graph: ${noOg.length}/${ok.length}`);
  console.log(`Imágenes sin alt: ${totalNoAlt}/${totalImgs}`);

  // Save full report to JSON
  fs.writeFileSync('internal-pages-report.json', JSON.stringify(REPORT, null, 2));
  console.log('\nReporte completo guardado en: internal-pages-report.json');
}

main().catch(e => { console.error(e); process.exit(1); });
