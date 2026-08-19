import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "球体计算";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "sphere",
    description: "球体体积与表面积。",
    parameters: {"r":{"type":"number","required":true,"description":"r"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: { volume: Math.round(4 / 3 * Math.PI * a.r ** 3 * 1e4) / 1e4, surface: Math.round(4 * Math.PI * a.r ** 2 * 1e4) / 1e4 } }))(args),
  }));
}

export { apply, inject, name };
