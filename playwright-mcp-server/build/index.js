import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema, } from '@modelcontextprotocol/sdk/types.js';
import { manager } from './utils/playwright.js';
import * as browserTools from './tools/browser.js';
import * as interactionTools from './tools/interaction.js';
import * as extractionTools from './tools/extraction.js';
const server = new Server({
    name: 'playwright-mcp',
    version: '1.0.0',
}, {
    capabilities: {
        tools: {},
    },
});
const tools = [
    // Browser navigation
    {
        name: 'create_page',
        description: 'Create a new browser page',
        inputSchema: {
            type: 'object',
            properties: {
                url: {
                    type: 'string',
                    description: 'Optional URL to navigate to',
                },
            },
        },
    },
    {
        name: 'navigate',
        description: 'Navigate to a URL',
        inputSchema: {
            type: 'object',
            properties: {
                pageId: { type: 'string', description: 'Page ID' },
                url: { type: 'string', description: 'URL to navigate to' },
            },
            required: ['pageId', 'url'],
        },
    },
    {
        name: 'screenshot',
        description: 'Take a screenshot of the page',
        inputSchema: {
            type: 'object',
            properties: {
                pageId: { type: 'string', description: 'Page ID' },
                filename: { type: 'string', description: 'Optional filename' },
            },
            required: ['pageId'],
        },
    },
    {
        name: 'get_current_url',
        description: 'Get current page URL',
        inputSchema: {
            type: 'object',
            properties: {
                pageId: { type: 'string', description: 'Page ID' },
            },
            required: ['pageId'],
        },
    },
    {
        name: 'reload',
        description: 'Reload the page',
        inputSchema: {
            type: 'object',
            properties: {
                pageId: { type: 'string', description: 'Page ID' },
            },
            required: ['pageId'],
        },
    },
    // Interaction tools
    {
        name: 'click',
        description: 'Click on an element',
        inputSchema: {
            type: 'object',
            properties: {
                pageId: { type: 'string', description: 'Page ID' },
                selector: { type: 'string', description: 'CSS selector' },
            },
            required: ['pageId', 'selector'],
        },
    },
    {
        name: 'type',
        description: 'Type text into an input field',
        inputSchema: {
            type: 'object',
            properties: {
                pageId: { type: 'string', description: 'Page ID' },
                selector: { type: 'string', description: 'CSS selector' },
                text: { type: 'string', description: 'Text to type' },
            },
            required: ['pageId', 'selector', 'text'],
        },
    },
    {
        name: 'wait_for_selector',
        description: 'Wait for an element to appear',
        inputSchema: {
            type: 'object',
            properties: {
                pageId: { type: 'string', description: 'Page ID' },
                selector: { type: 'string', description: 'CSS selector' },
                timeout: { type: 'number', description: 'Timeout in ms (default: 30000)' },
            },
            required: ['pageId', 'selector'],
        },
    },
    {
        name: 'clear_input',
        description: 'Clear an input field',
        inputSchema: {
            type: 'object',
            properties: {
                pageId: { type: 'string', description: 'Page ID' },
                selector: { type: 'string', description: 'CSS selector' },
            },
            required: ['pageId', 'selector'],
        },
    },
    // Extraction tools
    {
        name: 'get_text_content',
        description: 'Get all text content from the page',
        inputSchema: {
            type: 'object',
            properties: {
                pageId: { type: 'string', description: 'Page ID' },
            },
            required: ['pageId'],
        },
    },
    {
        name: 'query_selector',
        description: 'Query a single element',
        inputSchema: {
            type: 'object',
            properties: {
                pageId: { type: 'string', description: 'Page ID' },
                selector: { type: 'string', description: 'CSS selector' },
            },
            required: ['pageId', 'selector'],
        },
    },
    {
        name: 'query_selector_all',
        description: 'Query multiple elements',
        inputSchema: {
            type: 'object',
            properties: {
                pageId: { type: 'string', description: 'Page ID' },
                selector: { type: 'string', description: 'CSS selector' },
            },
            required: ['pageId', 'selector'],
        },
    },
    {
        name: 'get_all_links',
        description: 'Get all links from the page',
        inputSchema: {
            type: 'object',
            properties: {
                pageId: { type: 'string', description: 'Page ID' },
            },
            required: ['pageId'],
        },
    },
    {
        name: 'get_meta_tags',
        description: 'Get meta tags from the page',
        inputSchema: {
            type: 'object',
            properties: {
                pageId: { type: 'string', description: 'Page ID' },
            },
            required: ['pageId'],
        },
    },
    {
        name: 'list_pages',
        description: 'List all open pages',
        inputSchema: {
            type: 'object',
            properties: {},
        },
    },
    {
        name: 'close_page',
        description: 'Close a page',
        inputSchema: {
            type: 'object',
            properties: {
                pageId: { type: 'string', description: 'Page ID' },
            },
            required: ['pageId'],
        },
    },
];
server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools,
}));
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    const pageId = args.pageId;
    const url = args.url;
    const selector = args.selector;
    const text = args.text;
    const filename = args.filename;
    const timeout = args.timeout;
    try {
        switch (name) {
            case 'create_page': {
                const { pageId: newPageId, page } = await manager.createPage(url);
                return {
                    content: [{ type: 'text', text: `Created page ${newPageId}${url ? ` and navigated to ${url}` : ''}` }],
                };
            }
            case 'navigate':
                if (!pageId || !url)
                    throw new Error('Missing pageId or url');
                return {
                    content: [{ type: 'text', text: JSON.stringify(await browserTools.navigate(pageId, url)) }],
                };
            case 'screenshot':
                if (!pageId)
                    throw new Error('Missing pageId');
                return {
                    content: [{ type: 'text', text: JSON.stringify(await browserTools.screenshot(pageId, filename)) }],
                };
            case 'get_current_url':
                if (!pageId)
                    throw new Error('Missing pageId');
                return {
                    content: [{ type: 'text', text: JSON.stringify(await browserTools.getCurrentUrl(pageId)) }],
                };
            case 'reload':
                if (!pageId)
                    throw new Error('Missing pageId');
                return {
                    content: [{ type: 'text', text: JSON.stringify(await browserTools.reload(pageId)) }],
                };
            case 'click':
                if (!pageId || !selector)
                    throw new Error('Missing pageId or selector');
                return {
                    content: [{ type: 'text', text: JSON.stringify(await interactionTools.click(pageId, selector)) }],
                };
            case 'type':
                if (!pageId || !selector || !text)
                    throw new Error('Missing pageId, selector, or text');
                return {
                    content: [{ type: 'text', text: JSON.stringify(await interactionTools.type(pageId, selector, text)) }],
                };
            case 'wait_for_selector':
                if (!pageId || !selector)
                    throw new Error('Missing pageId or selector');
                return {
                    content: [
                        { type: 'text', text: JSON.stringify(await interactionTools.waitForSelector(pageId, selector, timeout)) },
                    ],
                };
            case 'clear_input':
                if (!pageId || !selector)
                    throw new Error('Missing pageId or selector');
                return {
                    content: [{ type: 'text', text: JSON.stringify(await interactionTools.clearInput(pageId, selector)) }],
                };
            case 'get_text_content':
                if (!pageId)
                    throw new Error('Missing pageId');
                return {
                    content: [{ type: 'text', text: JSON.stringify(await extractionTools.getTextContent(pageId)) }],
                };
            case 'query_selector':
                if (!pageId || !selector)
                    throw new Error('Missing pageId or selector');
                return {
                    content: [{ type: 'text', text: JSON.stringify(await extractionTools.querySelector(pageId, selector)) }],
                };
            case 'query_selector_all':
                if (!pageId || !selector)
                    throw new Error('Missing pageId or selector');
                return {
                    content: [{ type: 'text', text: JSON.stringify(await extractionTools.querySelectorAll(pageId, selector)) }],
                };
            case 'get_all_links':
                if (!pageId)
                    throw new Error('Missing pageId');
                return {
                    content: [{ type: 'text', text: JSON.stringify(await extractionTools.getAllLinks(pageId)) }],
                };
            case 'get_meta_tags':
                if (!pageId)
                    throw new Error('Missing pageId');
                return {
                    content: [{ type: 'text', text: JSON.stringify(await extractionTools.getMetaTags(pageId)) }],
                };
            case 'list_pages':
                return {
                    content: [{ type: 'text', text: JSON.stringify({ pages: manager.listPages() }) }],
                };
            case 'close_page':
                if (!pageId)
                    throw new Error('Missing pageId');
                await manager.closePage(pageId);
                return {
                    content: [{ type: 'text', text: `Closed page ${pageId}` }],
                };
            default:
                return {
                    content: [{ type: 'text', text: `Unknown tool: ${name}` }],
                    isError: true,
                };
        }
    }
    catch (error) {
        return {
            content: [{ type: 'text', text: `Error: ${error instanceof Error ? error.message : String(error)}` }],
            isError: true,
        };
    }
});
async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error('Playwright MCP server running on stdio');
    process.on('SIGINT', async () => {
        await manager.closeAll();
        process.exit(0);
    });
}
main().catch(console.error);
//# sourceMappingURL=index.js.map