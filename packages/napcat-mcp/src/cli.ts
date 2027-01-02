#!/usr/bin/env node
// napcat-mcp 进程入口：stdio 传输。标准输出只承载 MCP 协议消息，诊断全部写标准错误。

import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { OneBotClient, OneBotRequestError, parseOneBotConfig } from './onebot.js';
import { createNapCatServer, logDiagnostic } from './server.js';

async function main (): Promise<void> {
  const config = parseOneBotConfig(process.env);
  const client = new OneBotClient(config);
  const server = createNapCatServer(client);

  server.onerror = (error) => {
    logDiagnostic(`协议错误: ${error instanceof Error ? error.message : String(error)}`);
  };

  const transport = new StdioServerTransport();
  transport.onclose = () => {
    logDiagnostic('客户端已断开，进程退出');
    process.exit(0);
  };

  await server.connect(transport);
  logDiagnostic('stdio 服务已启动，等待 MCP 客户端请求');
}

main().catch((error) => {
  const message = error instanceof OneBotRequestError
    ? error.message
    : 'napcat-mcp 启动失败，请检查环境变量 NAPCAT_ONEBOT_URL';
  logDiagnostic(message);
  process.exit(1);
});
