import { manager } from '../utils/playwright.js';
import * as fs from 'fs';

export async function navigate(pageId: string, url: string) {
  const page = manager.getPage(pageId);
  await page.goto(url, { waitUntil: 'networkidle' });
  return {
    success: true,
    url: page.url(),
    title: await page.title(),
  };
}

export async function getCurrentUrl(pageId: string) {
  const page = manager.getPage(pageId);
  return { url: page.url() };
}

export async function getPageTitle(pageId: string) {
  const page = manager.getPage(pageId);
  return { title: await page.title() };
}

export async function screenshot(pageId: string, filename?: string) {
  const page = manager.getPage(pageId);
  const path = filename || `screenshot_${Date.now()}.png`;
  await page.screenshot({ path });
  return { success: true, path };
}

export async function savePdf(pageId: string, filename?: string) {
  const page = manager.getPage(pageId);
  const path = filename || `document_${Date.now()}.pdf`;
  await page.pdf({ path });
  return { success: true, path };
}

export async function waitForNavigation(pageId: string, timeout: number = 30000) {
  const page = manager.getPage(pageId);
  await page.waitForLoadState('networkidle', { timeout });
  return { success: true, url: page.url() };
}

export async function goBack(pageId: string) {
  const page = manager.getPage(pageId);
  await page.goBack({ waitUntil: 'networkidle' });
  return { success: true, url: page.url() };
}

export async function goForward(pageId: string) {
  const page = manager.getPage(pageId);
  await page.goForward({ waitUntil: 'networkidle' });
  return { success: true, url: page.url() };
}

export async function reload(pageId: string) {
  const page = manager.getPage(pageId);
  await page.reload({ waitUntil: 'networkidle' });
  return { success: true, url: page.url() };
}
