import { chromium } from 'playwright';

async function analyzeStructure() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    console.log('Navegando a https://www.casa.org.ar...');
    await page.goto('https://www.casa.org.ar', { waitUntil: 'networkidle', timeout: 30000 });

    const title = await page.title();
    const url = page.url();

    console.log('\n========================================');
    console.log('ANÁLISIS DE ESTRUCTURA - www.casa.org.ar');
    console.log('========================================');
    console.log(`Título: ${title}`);
    console.log(`URL: ${url}`);

    // 1. Estructura semántica HTML5
    console.log('\n=== 1. ESTRUCTURA SEMÁNTICA ===');
    const semantic = await page.evaluate(() => {
      const result = {};
      ['header', 'nav', 'main', 'aside', 'section', 'article', 'footer'].forEach(tag => {
        result[tag] = document.querySelectorAll(tag).length;
      });
      return result;
    });
    Object.entries(semantic).forEach(([tag, count]) => {
      if (count > 0) console.log(`  <${tag}>: ${count}`);
    });

    // 2. Jerarquía de encabezados
    console.log('\n=== 2. JERARQUÍA DE ENCABEZADOS ===');
    const headings = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('h1, h2, h3, h4'))
        .map(h => ({ level: h.tagName, text: h.innerText.trim() }))
        .filter(h => h.text.length > 0);
    });
    headings.slice(0, 30).forEach(h => {
      const indent = '  '.repeat(parseInt(h.level[1]) - 1);
      console.log(`${indent}${h.level}: ${h.text.substring(0, 70)}`);
    });

    // 3. Menú principal de navegación
    console.log('\n=== 3. MENÚ PRINCIPAL DE NAVEGACIÓN ===');
    const navMenus = await page.evaluate(() => {
      const navs = document.querySelectorAll('nav, .menu, .navbar, #menu, [role="navigation"]');
      const menus = [];
      navs.forEach(nav => {
        const items = Array.from(nav.querySelectorAll('a'))
          .map(a => a.innerText.trim())
          .filter(t => t.length > 0 && t.length < 50);
        if (items.length > 0) {
          menus.push([...new Set(items)]);
        }
      });
      return menus;
    });
    navMenus.forEach((menu, i) => {
      console.log(`\nNavegación ${i + 1}:`);
      menu.slice(0, 15).forEach(item => console.log(`  • ${item}`));
    });

    // 4. Secciones principales (por id o class destacados)
    console.log('\n=== 4. SECCIONES PRINCIPALES ===');
    const sections = await page.evaluate(() => {
      const result = [];
      document.querySelectorAll('section, [class*="section"], [id]').forEach(el => {
        const id = el.id;
        const cls = typeof el.className === 'string' ? el.className : '';
        const tag = el.tagName.toLowerCase();
        const heading = el.querySelector('h1, h2, h3');
        if ((id || cls) && heading) {
          result.push({
            tag,
            id: id || null,
            class: cls.split(' ').filter(c => c.length > 0).slice(0, 3).join(' '),
            title: heading.innerText.trim().substring(0, 60)
          });
        }
      });
      return result.slice(0, 15);
    });
    sections.forEach(s => {
      const ref = s.id ? `#${s.id}` : `.${s.class}`;
      console.log(`  <${s.tag} ${ref}> → "${s.title}"`);
    });

    // 5. Imágenes principales (banner/hero)
    console.log('\n=== 5. IMÁGENES PRINCIPALES (Banner/Hero) ===');
    const images = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('img'))
        .map(img => ({
          alt: img.alt,
          src: img.src,
          width: img.naturalWidth,
          height: img.naturalHeight
        }))
        .filter(img => img.width > 300)
        .slice(0, 8);
    });
    images.forEach(img => {
      console.log(`  • ${img.alt || '(sin alt)'} [${img.width}x${img.height}]`);
    });

    // 6. Footer
    console.log('\n=== 6. ESTRUCTURA DEL FOOTER ===');
    const footer = await page.evaluate(() => {
      const f = document.querySelector('footer');
      if (!f) return null;
      const links = Array.from(f.querySelectorAll('a'))
        .map(a => a.innerText.trim())
        .filter(t => t.length > 0 && t.length < 50);
      const text = f.innerText.substring(0, 300);
      return { links: [...new Set(links)].slice(0, 20), text };
    });
    if (footer) {
      console.log('Enlaces del footer:');
      footer.links.forEach(l => console.log(`  • ${l}`));
    }

    // 7. Recursos técnicos
    console.log('\n=== 7. CARACTERÍSTICAS TÉCNICAS ===');
    const tech = await page.evaluate(() => {
      return {
        forms: document.querySelectorAll('form').length,
        buttons: document.querySelectorAll('button').length,
        iframes: document.querySelectorAll('iframe').length,
        videos: document.querySelectorAll('video').length,
        scripts: document.querySelectorAll('script').length,
        stylesheets: document.querySelectorAll('link[rel="stylesheet"]').length,
        totalLinks: document.querySelectorAll('a').length,
        totalImages: document.querySelectorAll('img').length,
        generator: document.querySelector('meta[name="generator"]')?.getAttribute('content') || 'no detectado'
      };
    });
    Object.entries(tech).forEach(([key, val]) => {
      console.log(`  ${key}: ${val}`);
    });

    // Screenshot final
    await page.screenshot({ path: 'casa-structure.png', fullPage: true });
    console.log('\nScreenshot completo guardado: casa-structure.png');

    console.log('\n========================================');
    console.log('Análisis estructural completado');
    console.log('========================================');

  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await browser.close();
  }
}

analyzeStructure();
