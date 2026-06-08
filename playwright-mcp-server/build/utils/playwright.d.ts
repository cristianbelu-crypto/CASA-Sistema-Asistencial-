import { Browser, Page } from 'playwright';
export declare class PlaywrightManager {
    private browser;
    private pages;
    private pageCounter;
    initBrowser(): Promise<Browser>;
    createPage(url?: string): Promise<{
        pageId: string;
        page: Page;
    }>;
    getPage(pageId: string): Page;
    closePage(pageId: string): Promise<void>;
    closeAll(): Promise<void>;
    listPages(): string[];
}
export declare const manager: PlaywrightManager;
//# sourceMappingURL=playwright.d.ts.map