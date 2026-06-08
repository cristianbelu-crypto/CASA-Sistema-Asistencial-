import { manager } from '../utils/playwright.js';

export async function click(pageId: string, selector: string) {
  const page = manager.getPage(pageId);
  await page.click(selector);
  return { success: true, selector };
}

export async function type(pageId: string, selector: string, text: string) {
  const page = manager.getPage(pageId);
  await page.fill(selector, text);
  return { success: true, selector, text };
}

export async function pressKey(pageId: string, key: string) {
  const page = manager.getPage(pageId);
  await page.press('body', key);
  return { success: true, key };
}

export async function selectOption(pageId: string, selector: string, value: string) {
  const page = manager.getPage(pageId);
  await page.selectOption(selector, value);
  return { success: true, selector, value };
}

export async function hover(pageId: string, selector: string) {
  const page = manager.getPage(pageId);
  await page.hover(selector);
  return { success: true, selector };
}

export async function focus(pageId: string, selector: string) {
  const page = manager.getPage(pageId);
  await page.focus(selector);
  return { success: true, selector };
}

export async function waitForSelector(pageId: string, selector: string, timeout: number = 30000) {
  const page = manager.getPage(pageId);
  await page.waitForSelector(selector, { timeout });
  return { success: true, selector, found: true };
}

export async function waitForText(pageId: string, text: string, timeout: number = 30000) {
  const page = manager.getPage(pageId);
  await page.waitForFunction(
    (searchText) => document.body.innerText.includes(searchText),
    text,
    { timeout }
  );
  return { success: true, text, found: true };
}

export async function clearInput(pageId: string, selector: string) {
  const page = manager.getPage(pageId);
  await page.fill(selector, '');
  return { success: true, selector };
}

export async function doubleClick(pageId: string, selector: string) {
  const page = manager.getPage(pageId);
  await page.dblclick(selector);
  return { success: true, selector };
}

export async function rightClick(pageId: string, selector: string) {
  const page = manager.getPage(pageId);
  await page.click(selector, { button: 'right' });
  return { success: true, selector };
}
