import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// Step 1: Create the MCP server
const server = new McpServer({
  name: "weather-demo",
  version: "1.0.0",
});

// Step 2: Register a tool
server.registerTool(
  "get_weather",
  {
    description: "Get a simple weather report for a city",
    inputSchema: {
      city: z.string().describe("City name"),
      country: z.string().optional().describe("Optional country code"),
    },
  },
  async ({ city, country }) => {
    const location = country ? `${city}, ${country}` : city;
    const temperature = 20 + Math.floor(Math.random() * 15);
    const condition = ["sunny", "cloudy", "rainy"][Math.floor(Math.random() * 3)];

    const result = {
      city,
      country,
      temperatureC: temperature,
      condition,
    };

    return {
      content: [
        {
          type: "text",
          text: `Weather in ${location}: ${temperature}°C and ${condition}.`,
        },
      ],
      structuredContent: result,
    };
  },
);

// Step 3: Start the server over stdio
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Weather MCP server running on stdio");
}

main().catch((error) => {
  console.error("Server error:", error);
  process.exit(1);
});