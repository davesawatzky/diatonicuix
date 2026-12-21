# DiatonicUIX MCP

Use `createDiatonicMcpServer` from `@diatonicuix/mcp` to create a server
without connecting a transport. Use `runDiatonicMcpServer` to start it over
stdio. Both take a `DiatonicMcpConfig` that supplies the component data and
the framework's documentation URL.

The generated Vue and Angular examples target DiatonicVue and DiatonicNG,
respectively, and use presets from `@diatonicuix/themes`.
