import { chromium, Browser, Page } from 'playwright';

export class PlaywrightManager {
  private browser: Browser | null = null;
  private pages: Map<string, Page> = new Map();
  private pageCounter = 0;

  async initBrowser() {
    if (!this.browser) {
      this.browser = await chromium.launch({ headless: true });
    }
    return this.browser;
  }

  async createPage(url?: string) {
    const browser = await this.initBrowser();
    const page = await browser.newPage();
    const pageId = `page_${++this.pageCounter}`;

    if (url) {
      await page.goto(url, { waitUntil: 'networkidle' });
    }

    this.pages.set(pageId, page);
    return { pageId, page };
  }

  getPage(pageId: string) {
    const page = this.pages.get(pageId);
    if (!page) throw new Error(`Page ${pageId} not found`);
    return page;
  }

  async closePage(pageId: string) {
    const page = this.pages.get(pageId);
    if (page) {
      await page.close();
      this.pages.delete(pageId);
    }
  }

  async closeAll() {
    for (const [, page] of this.pages) {
      await page.close();
    }
    this.pages.clear();

    if (this.browser) {
      await this.browser.close();
      this.browser = null;
    }
  }

  listPages() {
    return Array.from(this.pages.keys());
  }
}

export const manager = new PlaywrightManager();
