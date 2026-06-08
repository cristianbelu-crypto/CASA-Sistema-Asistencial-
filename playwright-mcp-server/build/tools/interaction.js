import { manager } from '../utils/playwright.js';
export async function click(pageId, selector) {
    const page = manager.getPage(pageId);
    await page.click(selector);
    return { success: true, selector };
}
export async function type(pageId, selector, text) {
    const page = manager.getPage(pageId);
    await page.fill(selector, text);
    return { success: true, selector, text };
}
export async function pressKey(pageId, key) {
    const page = manager.getPage(pageId);
    await page.press('body', key);
    return { success: true, key };
}
export async function selectOption(pageId, selector, value) {
    const page = manager.getPage(pageId);
    await page.selectOption(selector, value);
    return { success: true, selector, value };
}
export async function hover(pageId, selector) {
    const page = manager.getPage(pageId);
    await page.hover(selector);
    return { success: true, selector };
}
export async function focus(pageId, selector) {
    const page = manager.getPage(pageId);
    await page.focus(selector);
    return { success: true, selector };
}
export async function waitForSelector(pageId, selector, timeout = 30000) {
    const page = manager.getPage(pageId);
    await page.waitForSelector(selector, { timeout });
    return { success: true, selector, found: true };
}
export async function waitForText(pageId, text, timeout = 30000) {
    const page = manager.getPage(pageId);
    await page.waitForFunction((searchText) => document.body.innerText.includes(searchText), text, { timeout });
    return { success: true, text, found: true };
}
export async function clearInput(pageId, selector) {
    const page = manager.getPage(pageId);
    await page.fill(selector, '');
    return { success: true, selector };
}
export async function doubleClick(pageId, selector) {
    const page = manager.getPage(pageId);
    await page.dblclick(selector);
    return { success: true, selector };
}
export async function rightClick(pageId, selector) {
    const page = manager.getPage(pageId);
    await page.click(selector, { button: 'right' });
    return { success: true, selector };
}
//# sourceMappingURL=interaction.js.map