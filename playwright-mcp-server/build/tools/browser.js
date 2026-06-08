import { manager } from '../utils/playwright.js';
export async function navigate(pageId, url) {
    const page = manager.getPage(pageId);
    await page.goto(url, { waitUntil: 'networkidle' });
    return {
        success: true,
        url: page.url(),
        title: await page.title(),
    };
}
export async function getCurrentUrl(pageId) {
    const page = manager.getPage(pageId);
    return { url: page.url() };
}
export async function getPageTitle(pageId) {
    const page = manager.getPage(pageId);
    return { title: await page.title() };
}
export async function screenshot(pageId, filename) {
    const page = manager.getPage(pageId);
    const path = filename || `screenshot_${Date.now()}.png`;
    await page.screenshot({ path });
    return { success: true, path };
}
export async function savePdf(pageId, filename) {
    const page = manager.getPage(pageId);
    const path = filename || `document_${Date.now()}.pdf`;
    await page.pdf({ path });
    return { success: true, path };
}
export async function waitForNavigation(pageId, timeout = 30000) {
    const page = manager.getPage(pageId);
    await page.waitForLoadState('networkidle', { timeout });
    return { success: true, url: page.url() };
}
export async function goBack(pageId) {
    const page = manager.getPage(pageId);
    await page.goBack({ waitUntil: 'networkidle' });
    return { success: true, url: page.url() };
}
export async function goForward(pageId) {
    const page = manager.getPage(pageId);
    await page.goForward({ waitUntil: 'networkidle' });
    return { success: true, url: page.url() };
}
export async function reload(pageId) {
    const page = manager.getPage(pageId);
    await page.reload({ waitUntil: 'networkidle' });
    return { success: true, url: page.url() };
}
//# sourceMappingURL=browser.js.map