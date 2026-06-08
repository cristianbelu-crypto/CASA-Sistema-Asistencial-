import { chromium } from 'playwright';
import * as fs from 'fs';

async function analyzeCasa() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    // Navigate
    console.log('Navigating to https://www.casa.org.ar...');
    await page.goto('https://www.casa.org.ar', { waitUntil: 'networkidle' });

    // Take screenshot
    console.log('Taking screenshot...');
    await page.screenshot({ path: 'casa-screenshot.png' });
    console.log('✓ Screenshot saved: casa-screenshot.png');

    // Get page content
    console.log('\n=== PAGE TITLE ===');
    const title = await page.title();
    console.log(title);

    console.log('\n=== PAGE URL ===');
    console.log(page.url());

    // Get text content
    console.log('\n=== TEXT CONTENT (first 1000 chars) ===');
    const text = await page.evaluate(() => document.body.innerText);
    console.log(text.substring(0, 1000));

    // Get all links
    console.log('\n=== MAIN NAVIGATION LINKS ===');
    const links = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('a')).map(a => ({
        text: a.innerText.trim(),
        href: a.href,
        title: a.title
      })).filter(l => l.text.length > 0);
    });

    const mainLinks = links.filter(l =>
      l.text.toLowerCase().includes('casa') ||
      l.text.toLowerCase().includes('afili') ||
      l.text.toLowerCase().includes('cobertua') ||
      l.text.toLowerCase().includes('servici') ||
      l.text.toLowerCase().includes('novedade')
    ).slice(0, 15);

    mainLinks.forEach(link => {
      console.log(`• ${link.text}`);
      console.log(`  URL: ${link.href.substring(0, 80)}`);
    });

    // Get meta tags
    console.log('\n=== META INFORMATION ===');
    const meta = await page.evaluate(() => {
      const tags = {};
      document.querySelectorAll('meta').forEach(tag => {
        const name = tag.getAttribute('name') || tag.getAttribute('property');
        const content = tag.getAttribute('content');
        if (name && content) tags[name] = content;
      });
      return tags;
    });

    console.log('Description:', meta['description']);
    console.log('Keywords:', meta['keywords']);
    console.log('Viewport:', meta['viewport']);

    // Get headings structure
    console.log('\n=== PAGE STRUCTURE (Headings) ===');
    const headings = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('h1, h2, h3')).map(h => ({
        level: h.tagName,
        text: h.innerText.trim()
      })).slice(0, 20);
    });

    headings.forEach(h => {
      const indent = h.level === 'H1' ? '  ' : h.level === 'H2' ? '    ' : '      ';
      console.log(`${indent}${h.level}: ${h.text.substring(0, 60)}`);
    });

    // Get contact info
    console.log('\n=== CONTACT & SOCIAL INFO ===');
    const contactInfo = await page.evaluate(() => {
      const info = {
        phones: [],
        emails: [],
        social: [],
        address: []
      };

      // Look for phone numbers
      const textContent = document.body.innerText;
      const phonePattern = /(\d{3,4}[-\s]?\d{3,4}[-\s]?\d{4})/g;
      info.phones = [...new Set(textContent.match(phonePattern) || [])].slice(0, 5);

      // Look for emails
      const emailPattern = /[\w.-]+@[\w.-]+\.\w+/g;
      info.emails = [...new Set(textContent.match(emailPattern) || [])].slice(0, 5);

      // Social links
      Array.from(document.querySelectorAll('a')).forEach(a => {
        const href = a.href.toLowerCase();
        if (href.includes('facebook') || href.includes('instagram') ||
            href.includes('twitter') || href.includes('whatsapp') || href.includes('youtube')) {
          info.social.push({
            platform: a.title || a.innerText || href,
            url: a.href
          });
        }
      });

      return info;
    });

    if (contactInfo.phones.length > 0) {
      console.log('Phones:', contactInfo.phones.join(', '));
    }
    if (contactInfo.emails.length > 0) {
      console.log('Emails:', contactInfo.emails.join(', '));
    }
    if (contactInfo.social.length > 0) {
      console.log('Social Media:');
      contactInfo.social.forEach(s => {
        console.log(`  • ${s.platform}`);
      });
    }

    console.log('\n✅ Analysis complete!');

  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await browser.close();
  }
}

analyzeCasa();
