import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { expect, test } from 'vite-plus/test';
import { createDiatonicMcpServer, type DiatonicMcpConfig } from './index.js';

test('creates a Diatonic MCP server that generates DiatonicVue imports and setup', async () => {
    const config: DiatonicMcpConfig = {
        name: 'diatonic-mcp',
        version: '1.0.0',
        baseUrl: 'https://example.com',
        frameworkName: 'DiatonicVue',
        slotKey: 'slots',
        codeLanguage: 'javascript',
        compatibility: 'Vue 3.x',
        loadComponentsData: async () => ({
            version: '1.0.0',
            generatedAt: '2026-01-01',
            components: [
                {
                    name: 'Button',
                    title: 'Button',
                    description: 'A button.',
                    sections: [],
                    api: { props: null, emits: null, pt: null, styles: null, tokens: null }
                }
            ]
        })
    };
    const server = await createDiatonicMcpServer(config);
    const client = new Client({ name: 'test-client', version: '1.0.0' });
    const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();

    try {
        await server.connect(serverTransport);
        await client.connect(clientTransport);

        const componentImport = await client.callTool({ name: 'get_component_import', arguments: { component: 'Button' } });
        const installation = await client.callTool({ name: 'get_installation', arguments: { environment: 'vite' } });

        expect(componentImport).toMatchObject({
            content: [{ type: 'text', text: expect.stringContaining("import Button from 'diatonicvue/button';") }]
        });
        expect(installation).toMatchObject({
            content: [{ type: 'text', text: expect.stringContaining("import DiatonicVue from 'diatonicvue/config'") }]
        });
    } finally {
        await client.close();
        await server.close();
    }
});
