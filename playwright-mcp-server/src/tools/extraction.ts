import { manager } from '../utils/playwright.js';

export async function getPageContent(pageId: string) {
  const page = manager.getPage(pageId);
  const content = await page.content();
  return { html: content };
}

export async function getTextContent(pageId: string) {
  const page = manager.getPage(pageId);
  const text = await page.evaluate(() => document.body.innerText);
  return { text };
}

export async function querySelector(pageId: string, selector: string) {
  const page = manager.getPage(pageId);
  const element = await page.$(selector);
  if (!element) return { found: false };

  const text = await page.evaluate((sel: string) => {
    const el = document.querySelector(sel) as HTMLElement | null;
    return el ? el.innerText : null;
  }, selector);

  const html = await page.evaluate((sel: string) => {
    const el = document.querySelector(sel);
    return el ? el.outerHTML : null;
  }, selector);

  return { found: true, text, html };
}

export async function querySelectorAll(pageId: string, selector: string) {
  const page = manager.getPage(pageId);
  const elements = await page.evaluate((sel: string) => {
    return Array.from(document.querySelectorAll(sel)).map((el) => ({
      text: (el as HTMLElement).innerText,
      html: el.outerHTML,
    }));
  }, selector);

  return { count: elements.length, elements };
}

export async function getAttribute(pageId: string, selector: string, attribute: string) {
  const page = manager.getPage(pageId);
  const value = await page.getAttribute(selector, attribute);
  return { selector, attribute, value };
}

export async function getFormData(pageId: string, formSelector: string) {
  const page = manager.getPage(pageId);
  const formData = await page.evaluate((sel: string) => {
    const form = document.querySelector(sel);
    if (!form) return null;

    const data: Record<string, string | string[]> = {};
    const inputs = form.querySelectorAll('input, select, textarea');

    inputs.forEach((input) => {
      const element = input as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
      if (element.name) {
        if ((element as HTMLInputElement).type === 'checkbox' || (element as HTMLInputElement).type === 'radio') {
          if ((element as HTMLInputElement).checked) {
            if (data[element.name]) {
              if (!Array.isArray(data[element.name])) {
                data[element.name] = [data[element.name] as string];
              }
              (data[element.name] as string[]).push(element.value);
            } else {
              data[element.name] = element.value;
            }
          }
        } else {
          data[element.name] = element.value;
        }
      }
    });

    return data;
  }, formSelector);

  return { formData };
}

export async function getAllLinks(pageId: string) {
  const page = manager.getPage(pageId);
  const links = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('a')).map((link) => ({
      text: link.innerText,
      href: link.href,
    }));
  });

  return { count: links.length, links };
}

export async function getMetaTags(pageId: string) {
  const page = manager.getPage(pageId);
  const meta = await page.evaluate(() => {
    const tags: Record<string, string> = {};
    document.querySelectorAll('meta').forEach((tag) => {
      const name = tag.getAttribute('name') || tag.getAttribute('property') || '';
      const content = tag.getAttribute('content') || '';
      if (name) tags[name] = content;
    });
    return tags;
  });

  return { meta };
}
