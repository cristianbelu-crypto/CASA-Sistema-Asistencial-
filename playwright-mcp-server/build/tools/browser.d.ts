export declare function navigate(pageId: string, url: string): Promise<{
    success: boolean;
    url: string;
    title: string;
}>;
export declare function getCurrentUrl(pageId: string): Promise<{
    url: string;
}>;
export declare function getPageTitle(pageId: string): Promise<{
    title: string;
}>;
export declare function screenshot(pageId: string, filename?: string): Promise<{
    success: boolean;
    path: string;
}>;
export declare function savePdf(pageId: string, filename?: string): Promise<{
    success: boolean;
    path: string;
}>;
export declare function waitForNavigation(pageId: string, timeout?: number): Promise<{
    success: boolean;
    url: string;
}>;
export declare function goBack(pageId: string): Promise<{
    success: boolean;
    url: string;
}>;
export declare function goForward(pageId: string): Promise<{
    success: boolean;
    url: string;
}>;
export declare function reload(pageId: string): Promise<{
    success: boolean;
    url: string;
}>;
//# sourceMappingURL=browser.d.ts.map