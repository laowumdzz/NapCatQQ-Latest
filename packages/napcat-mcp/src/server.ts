// MCP 服务端组装：注册清单中的只读工具，把工具调用转发给 OneBot 客户端。
// 未知工具和非法参数在发出 HTTP 请求之前就会被拒绝。

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import {
  CallToolRequestSchema,
  ErrorCode,
  ListToolsRequestSchema,
  McpError,
} from '@modelcontextprotocol/sdk/types.js';
import { OneBotClient, OneBotRequestError } from './onebot.js';
import { SERVER_NAME, SERVER_VERSION, toolCatalog } from './index.js';

/** 两个工具都只接收空对象，显式拒绝任何额外参数。 */
const EMPTY_OBJECT_SCHEMA = {
  type: 'object',
  properties: {},
  additionalProperties: false,
} as const;

/** 组装 MCP Server。调用方负责接入传输层（stdio）并 connect。 */
export function createNapCatServer (client: OneBotClient): Server {
  const server = new Server(
    { name: SERVER_NAME, version: SERVER_VERSION },
    { capabilities: { tools: {} } }
  );

  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: toolCatalog.map((tool) => ({
      name: tool.name,
      description: tool.description,
      inputSchema: EMPTY_OBJECT_SCHEMA,
    })),
  }));

  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    const tool = toolCatalog.find((entry) => entry.name === name);
    if (!tool) {
      // 未知工具按协议错误处理，绝不发起 HTTP 请求
      throw new McpError(ErrorCode.InvalidParams, `未知工具：${name}`);
    }

    assertEmptyArguments(args);

    try {
      const result = await tool.run(client);
      return {
        content: [{ type: 'text', text: JSON.stringify(result) }],
      };
    } catch (error) {
      const message = error instanceof OneBotRequestError
        ? error.message
        : '工具执行失败，请查看 napcat-mcp 服务端日志';
      if (!(error instanceof OneBotRequestError)) {
        logDiagnostic(`工具 ${name} 抛出未分类错误: ${error instanceof Error ? error.stack ?? error.message : String(error)}`);
      }
      return {
        content: [{ type: 'text', text: message }],
        isError: true,
      };
    }
  });

  return server;
}

/** 严格空对象参数校验：缺省视为空对象，其余一律拒绝。 */
function assertEmptyArguments (args: unknown): void {
  if (args === undefined) return;
  if (typeof args !== 'object' || args === null || Array.isArray(args)) {
    throw new McpError(ErrorCode.InvalidParams, '工具参数必须是空对象');
  }
  if (Object.keys(args).length > 0) {
    throw new McpError(ErrorCode.InvalidParams, '本首版工具不接收任何参数');
  }
}

/** 诊断只写标准错误，标准输出保留给 MCP 协议消息。 */
export function logDiagnostic (message: string): void {
  console.error(`[napcat-mcp] ${message}`);
}
