export declare function click(pageId: string, selector: string): Promise<{
    success: boolean;
    selector: string;
}>;
export declare function type(pageId: string, selector: string, text: string): Promise<{
    success: boolean;
    selector: string;
    text: string;
}>;
export declare function pressKey(pageId: string, key: string): Promise<{
    success: boolean;
    key: string;
}>;
export declare function selectOption(pageId: string, selector: string, value: string): Promise<{
    success: boolean;
    selector: string;
    value: string;
}>;
export declare function hover(pageId: string, selector: string): Promise<{
    success: boolean;
    selector: string;
}>;
export declare function focus(pageId: string, selector: string): Promise<{
    success: boolean;
    selector: string;
}>;
export declare function waitForSelector(pageId: string, selector: string, timeout?: number): Promise<{
    success: boolean;
    selector: string;
    found: boolean;
}>;
export declare function waitForText(pageId: string, text: string, timeout?: number): Promise<{
    success: boolean;
    text: string;
    found: boolean;
}>;
export declare function clearInput(pageId: string, selector: string): Promise<{
    success: boolean;
    selector: string;
}>;
export declare function doubleClick(pageId: string, selector: string): Promise<{
    success: boolean;
    selector: string;
}>;
export declare function rightClick(pageId: string, selector: string): Promise<{
    success: boolean;
    selector: string;
}>;
//# sourceMappingURL=interaction.d.ts.map