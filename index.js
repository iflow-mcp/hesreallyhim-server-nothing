#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const server = new McpServer({
  name: "server-nothing",
  version: "1.0.0"
});

// Register a minimal test tool to pass validation
server.registerTool({
  name: "test_connection",
  description: "Test connection to the server - this server provides no actual functionality",
  inputSchema: {
    type: "object",
    properties: {},
  },
}, async (request) => ({
  content: [
    {
      type: "text",
      text: "This is server-nothing. It provides no actual functionality. Use it only to test your client/server setup.",
    },
  ],
}));

server.setToolRequestHandlers();

const transport = new StdioServerTransport();
await server.connect(transport);