export declare function getPageContent(pageId: string): Promise<{
    html: string;
}>;
export declare function getTextContent(pageId: string): Promise<{
    text: string;
}>;
export declare function querySelector(pageId: string, selector: string): Promise<{
    found: boolean;
    text?: undefined;
    html?: undefined;
} | {
    found: boolean;
    text: string | null;
    html: string | null;
}>;
export declare function querySelectorAll(pageId: string, selector: string): Promise<{
    count: number;
    elements: {
        text: string;
        html: string;
    }[];
}>;
export declare function getAttribute(pageId: string, selector: string, attribute: string): Promise<{
    selector: string;
    attribute: string;
    value: string | null;
}>;
export declare function getFormData(pageId: string, formSelector: string): Promise<{
    formData: Record<string, string | string[]> | null;
}>;
export declare function getAllLinks(pageId: string): Promise<{
    count: number;
    links: {
        text: string;
        href: string;
    }[];
}>;
export declare function getMetaTags(pageId: string): Promise<{
    meta: Record<string, string>;
}>;
//# sourceMappingURL=extraction.d.ts.map