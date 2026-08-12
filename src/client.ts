import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { CallToolResultSchema } from "@modelcontextprotocol/sdk/types.js";

async function main() {
  const client = new Client(
    { name: "demo-client", version: "1.0.0" },
    { capabilities: {} },
  );

  const transport = new StdioClientTransport({
    command: "node",
    args: ["build/index.js"],
  });

  await client.connect(transport);

  const result = await client.request(
    {
      method: "tools/call",
      params: {
        name: "get_weather",
        arguments: {
          city: "Paris",
          country: "FR",
        },
      },
    },
    CallToolResultSchema,
  );

  console.log(JSON.stringify(result, null, 2));
  await transport.close();
}

main().catch((err) => {
  console.error("Client error:", err);
  process.exit(1);
});
