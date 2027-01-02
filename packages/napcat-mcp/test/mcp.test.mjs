// napcat-mcp 验收测试：以真实 stdio 子进程启动 dist/cli.js，并对接本机模拟的 OneBot HTTP 服务。
// 全程只访问回环地址上的模拟服务，不接触真实 QQ、真实凭据或外网，也不发送任何消息。

import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { test } from 'node:test';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

const TEST_DIR = path.dirname(fileURLToPath(import.meta.url));
const CLI_PATH = path.resolve(TEST_DIR, '..', 'dist', 'cli.js');
const SECRET_TOKEN = 'tok-secret-9f3a2b7c';
const EXPECTED_TOOLS = ['napcat_get_status', 'napcat_get_login_info'];

/** 启动本机模拟 OneBot HTTP 服务：handler 决定每个请求的响应，requests 记录收到的全部请求。 */
async function startMockOneBot (handler) {
  const requests = [];
  const server = http.createServer((req, res) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => {
      const record = {
        method: req.method,
        url: req.url,
        headers: req.headers,
        body: Buffer.concat(chunks).toString('utf8'),
      };
      requests.push(record);
      handler(record, res);
    });
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  const address = server.address();
  return {
    url: `http://127.0.0.1:${address.port}`,
    requests,
    close: () => new Promise((resolve) => {
      server.closeAllConnections();
      server.close(() => resolve());
    }),
  };
}

/** 写出 HTTP 响应；payload 为字符串时原样发送，便于构造非法 JSON。 */
function writeJson (res, status, payload) {
  const text = typeof payload === 'string' ? payload : JSON.stringify(payload);
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8' });
  res.end(text);
}

/** 构造 retcode=0 的 OneBot 成功信封。 */
function oneBotOk (data) {
  return { status: 'ok', retcode: 0, data };
}

/** 通过官方 MCP SDK 以真实 stdio 子进程启动 dist/cli.js 并完成 initialize 握手。 */
async function startMcpServer (env = {}) {
  if (!existsSync(CLI_PATH)) {
    throw new Error(`缺少构建产物 ${CLI_PATH}，请先执行 pnpm --filter napcat-mcp run build`);
  }
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [CLI_PATH],
    env,
    stderr: 'pipe',
  });
  let stderr = '';
  transport.stderr.on('data', (chunk) => {
    stderr += chunk.toString('utf8');
  });
  const client = new Client({ name: 'napcat-mcp-test', version: '0.0.0' });
  await client.connect(transport);
  return {
    client,
    stderr: () => stderr,
    close: () => client.close(),
  };
}

/** 取工具结果中唯一的文本块。 */
function resultText (result) {
  assert.ok(Array.isArray(result.content), 'content 必须是数组');
  assert.equal(result.content.length, 1, 'content 应只包含一个文本块');
  const [block] = result.content;
  assert.equal(block.type, 'text');
  assert.equal(typeof block.text, 'string');
  return block.text;
}

/** 断言工具调用成功，且 text 为期望 JSON 的字符串。 */
function assertToolOk (result, expected) {
  assert.notEqual(result.isError, true, `工具不应返回 isError：${resultText(result)}`);
  const text = resultText(result);
  assert.deepEqual(JSON.parse(text), expected);
  return text;
}

/** 断言工具调用失败：isError 为 true、文本匹配 pattern，且不含任何敏感片段。 */
function assertToolError (result, pattern, forbidden = []) {
  assert.equal(result.isError, true, '失败结果必须带 isError: true');
  const text = resultText(result);
  assert.match(text, pattern);
  for (const secret of forbidden) {
    assert.ok(!text.includes(secret), `错误信息不应包含敏感内容：${secret}`);
  }
  return text;
}

test('工具清单只暴露两个只读工具，且声明为空对象参数', async (t) => {
  const mock = await startMockOneBot((record, res) => writeJson(res, 200, oneBotOk({ online: true, good: true })));
  const mcp = await startMcpServer({ NAPCAT_ONEBOT_URL: mock.url });
  t.after(async () => {
    await mcp.close();
    await mock.close();
  });

  const serverInfo = mcp.client.getServerVersion();
  assert.equal(serverInfo?.name, 'napcat-mcp');
  assert.equal(serverInfo?.version, '0.0.1');
  const capabilities = mcp.client.getServerCapabilities();
  assert.ok(capabilities?.tools, '服务应声明 tools 能力');

  const { tools } = await mcp.client.listTools();
  assert.deepEqual(tools.map((tool) => tool.name), EXPECTED_TOOLS);
  for (const tool of tools) {
    assert.equal(typeof tool.description, 'string');
    assert.ok(tool.description.length > 0, `${tool.name} 应有中文说明`);
    assert.deepEqual(tool.inputSchema, {
      type: 'object',
      properties: {},
      additionalProperties: false,
    });
  }
  assert.equal(mock.requests.length, 0, '列出工具不应请求 OneBot');
});

test('napcat_get_status 只返回裁剪后的 online/good，并正确请求 /get_status', async (t) => {
  const mock = await startMockOneBot((record, res) => writeJson(res, 200, {
    status: 'ok',
    retcode: 0,
    data: { online: true, good: true, extra_field: 'should-not-leak', message: 'internal-detail' },
    message: 'upstream-message',
    wording: 'upstream-wording',
  }));
  const mcp = await startMcpServer({ NAPCAT_ONEBOT_URL: mock.url });
  t.after(async () => {
    await mcp.close();
    await mock.close();
  });

  const result = await mcp.client.callTool({ name: 'napcat_get_status', arguments: {} });
  const text = assertToolOk(result, { online: true, good: true });
  assert.deepEqual(Object.keys(JSON.parse(text)), ['online', 'good']);
  for (const leaked of ['extra_field', 'should-not-leak', 'internal-detail', 'upstream-message', 'upstream-wording']) {
    assert.ok(!text.includes(leaked), `结果不应透出 ${leaked}`);
  }

  assert.equal(mock.requests.length, 1);
  const [request] = mock.requests;
  assert.equal(request.method, 'POST');
  assert.equal(request.url, '/get_status');
  assert.match(request.headers['content-type'], /^application\/json/);
  assert.equal(request.body, '{}');
  assert.equal(request.headers.authorization, undefined, '未配置令牌时不应发送 Authorization');
});

test('napcat_get_login_info 只返回裁剪后的 user_id/nickname，省略 arguments 视为空对象', async (t) => {
  const mock = await startMockOneBot((record, res) => writeJson(res, 200, oneBotOk({
    user_id: 10001,
    nickname: '小冰',
    avatar: 'https://example.invalid/avatar.png',
    email: 'hidden@example.invalid',
  })));
  const mcp = await startMcpServer({ NAPCAT_ONEBOT_URL: `${mock.url}/` });
  t.after(async () => {
    await mcp.close();
    await mock.close();
  });

  const result = await mcp.client.callTool({ name: 'napcat_get_login_info' });
  const text = assertToolOk(result, { user_id: 10001, nickname: '小冰' });
  assert.deepEqual(Object.keys(JSON.parse(text)), ['user_id', 'nickname']);
  assert.ok(!text.includes('avatar') && !text.includes('hidden@example.invalid'), '结果不应透出未声明字段');

  assert.equal(mock.requests.length, 1);
  assert.equal(mock.requests[0].method, 'POST');
  assert.equal(mock.requests[0].url, '/get_login_info', '末尾斜杠不应产生双斜杠路径');
  assert.equal(mock.requests[0].body, '{}');
});

test('配置 NAPCAT_ONEBOT_TOKEN 时发送 Bearer 头，未配置或为空白时不发送', async (t) => {
  const mock = await startMockOneBot((record, res) => writeJson(res, 200, oneBotOk({ online: true, good: true })));
  t.after(() => mock.close());

  const withToken = await startMcpServer({ NAPCAT_ONEBOT_URL: mock.url, NAPCAT_ONEBOT_TOKEN: `  ${SECRET_TOKEN}  ` });
  try {
    const result = await withToken.client.callTool({ name: 'napcat_get_status', arguments: {} });
    assertToolOk(result, { online: true, good: true });
    assert.ok(!withToken.stderr().includes(SECRET_TOKEN), '标准错误不应包含令牌');
  } finally {
    await withToken.close();
  }
  assert.equal(mock.requests.length, 1);
  assert.equal(mock.requests[0].headers.authorization, `Bearer ${SECRET_TOKEN}`);

  const withoutToken = await startMcpServer({ NAPCAT_ONEBOT_URL: mock.url, NAPCAT_ONEBOT_TOKEN: '   ' });
  try {
    const result = await withoutToken.client.callTool({ name: 'napcat_get_status', arguments: {} });
    assertToolOk(result, { online: true, good: true });
  } finally {
    await withoutToken.close();
  }
  assert.equal(mock.requests.length, 2);
  assert.equal(mock.requests[1].headers.authorization, undefined, '空白令牌不应发送 Authorization');
});

test('未知工具与非法参数在发出 HTTP 请求前被协议层拒绝', async (t) => {
  const mock = await startMockOneBot((record, res) => writeJson(res, 200, oneBotOk({ online: true, good: true })));
  const mcp = await startMcpServer({ NAPCAT_ONEBOT_URL: mock.url });
  t.after(async () => {
    await mcp.close();
    await mock.close();
  });

  // 未知工具与多余参数由工具处理器抛出 InvalidParams(-32602)；
  // arguments 不是对象时由 MCP SDK 的 zod 校验直接拒绝（SDK 统一返回 -32603），同样不会发起 HTTP 请求。
  const rejected = [
    {
      label: '未知工具',
      params: { name: 'napcat_send_group_msg', arguments: {} },
      codes: [-32602],
      pattern: /未知工具/,
    },
    {
      label: '多余参数',
      params: { name: 'napcat_get_status', arguments: { group_id: 123 } },
      codes: [-32602],
      pattern: /不接收任何参数/,
    },
    {
      label: '数组参数',
      params: { name: 'napcat_get_login_info', arguments: [] },
      codes: [-32602, -32603],
      pattern: /arguments/,
    },
    {
      label: '字符串参数',
      params: { name: 'napcat_get_status', arguments: 'oops' },
      codes: [-32602, -32603],
      pattern: /arguments/,
    },
  ];

  for (const item of rejected) {
    await assert.rejects(
      () => mcp.client.callTool(item.params),
      (error) => {
        assert.ok(item.codes.includes(error.code), `${item.label} 应返回协议错误，实际 code=${error.code}`);
        assert.match(error.message, item.pattern);
        return true;
      }
    );
  }

  assert.equal(mock.requests.length, 0, '被拒绝的调用不应发出 HTTP 请求');

  const ok = await mcp.client.callTool({ name: 'napcat_get_status', arguments: {} });
  assertToolOk(ok, { online: true, good: true });
  assert.equal(mock.requests.length, 1, '被拒绝后服务仍可正常处理合法调用');
});

test('上游 403 返回脱敏鉴权错误，不泄露令牌与原始响应', async (t) => {
  const mock = await startMockOneBot((record, res) => writeJson(res, 403, {
    status: 'failed',
    retcode: 1403,
    message: `forbidden for ${SECRET_TOKEN}`,
    wording: 'raw-upstream-detail-7781',
  }));
  const mcp = await startMcpServer({ NAPCAT_ONEBOT_URL: mock.url, NAPCAT_ONEBOT_TOKEN: SECRET_TOKEN });
  t.after(async () => {
    await mcp.close();
    await mock.close();
  });

  const result = await mcp.client.callTool({ name: 'napcat_get_login_info', arguments: {} });
  const text = assertToolError(result, /403/, [SECRET_TOKEN, 'raw-upstream-detail-7781', 'forbidden']);
  assert.match(text, /鉴权失败/);
  assert.equal(mock.requests.length, 1);
  assert.equal(mock.requests[0].headers.authorization, `Bearer ${SECRET_TOKEN}`);
  assert.ok(!mcp.stderr().includes(SECRET_TOKEN), '标准错误不应包含令牌');
});

test('上游非 200 状态码返回脱敏错误', async (t) => {
  let status = 500;
  const mock = await startMockOneBot((record, res) => writeJson(res, status, {
    message: `raw-error-body-${status}`,
    token: SECRET_TOKEN,
  }));
  const mcp = await startMcpServer({ NAPCAT_ONEBOT_URL: mock.url, NAPCAT_ONEBOT_TOKEN: SECRET_TOKEN });
  t.after(async () => {
    await mcp.close();
    await mock.close();
  });

  for (const code of [500, 404, 502]) {
    status = code;
    const result = await mcp.client.callTool({ name: 'napcat_get_status', arguments: {} });
    const text = assertToolError(result, new RegExp(`HTTP ${code}`), [`raw-error-body-${code}`, SECRET_TOKEN]);
    assert.match(text, /异常状态码/);
  }
  assert.equal(mock.requests.length, 3);
});

test('上游无响应时约 5 秒后超时并返回脱敏错误', { timeout: 20000 }, async (t) => {
  const mock = await startMockOneBot(() => {
    // 故意不响应，模拟上游挂起
  });
  const mcp = await startMcpServer({ NAPCAT_ONEBOT_URL: mock.url, NAPCAT_ONEBOT_TOKEN: SECRET_TOKEN });
  t.after(async () => {
    await mcp.close();
    await mock.close();
  });

  const startedAt = Date.now();
  const result = await mcp.client.callTool({ name: 'napcat_get_status', arguments: {} }, undefined, { timeout: 15000 });
  const elapsed = Date.now() - startedAt;

  const text = assertToolError(result, /超时/, [SECRET_TOKEN]);
  assert.match(text, /5000ms/);
  assert.ok(elapsed >= 4500, `超时应接近 5 秒，实际 ${elapsed}ms`);
  assert.ok(elapsed < 12000, `超时不应明显超过 5 秒，实际 ${elapsed}ms`);
  assert.equal(mock.requests.length, 1);
  assert.ok(!mcp.stderr().includes(SECRET_TOKEN), '标准错误不应包含令牌');
});

test('上游 retcode 非零时返回脱敏错误，不透出 message/wording', async (t) => {
  const mock = await startMockOneBot((record, res) => writeJson(res, 200, {
    status: 'failed',
    retcode: 1200,
    data: null,
    message: `upstream-secret-message ${SECRET_TOKEN}`,
    wording: 'upstream-secret-wording',
  }));
  const mcp = await startMcpServer({ NAPCAT_ONEBOT_URL: mock.url, NAPCAT_ONEBOT_TOKEN: SECRET_TOKEN });
  t.after(async () => {
    await mcp.close();
    await mock.close();
  });

  const result = await mcp.client.callTool({ name: 'napcat_get_status', arguments: {} });
  const text = assertToolError(result, /retcode 1200/, [SECRET_TOKEN, 'upstream-secret-message', 'upstream-secret-wording']);
  assert.match(text, /执行失败/);
  assert.equal(mock.requests.length, 1);
  assert.ok(!mcp.stderr().includes(SECRET_TOKEN), '标准错误不应包含令牌');
});

test('响应不是合法 JSON 或信封结构异常时报错且不透出原始响应', async (t) => {
  const cases = [
    { name: '非 JSON 文本', raw: '<html>raw-secret-body-42</html>', pattern: /不是有效的 JSON/, forbidden: ['raw-secret-body-42'] },
    { name: 'JSON 数组', raw: '[]', pattern: /缺少 retcode/ },
    { name: 'JSON 字符串', raw: '"ok"', pattern: /结构不符合协议/ },
    { name: 'JSON null', raw: 'null', pattern: /结构不符合协议/ },
    { name: '缺少 retcode', raw: '{"data":{}}', pattern: /缺少 retcode/ },
    { name: 'retcode 非数字', raw: '{"retcode":"0","data":{}}', pattern: /缺少 retcode/ },
    { name: '缺少 data', raw: '{"retcode":0}', pattern: /缺少 data 对象/ },
    { name: 'data 为数组', raw: '{"retcode":0,"data":[]}', pattern: /缺少 data 对象/ },
    { name: 'data 为 null', raw: '{"retcode":0,"data":null}', pattern: /缺少 data 对象/ },
  ];
  let current = cases[0];
  const mock = await startMockOneBot((record, res) => writeJson(res, 200, current.raw));
  const mcp = await startMcpServer({ NAPCAT_ONEBOT_URL: mock.url, NAPCAT_ONEBOT_TOKEN: SECRET_TOKEN });
  t.after(async () => {
    await mcp.close();
    await mock.close();
  });

  for (const item of cases) {
    current = item;
    const result = await mcp.client.callTool({ name: 'napcat_get_status', arguments: {} });
    assertToolError(result, item.pattern, [...(item.forbidden ?? []), SECRET_TOKEN]);
  }
  assert.equal(mock.requests.length, cases.length);
});

test('响应 data 缺少字段或类型不符时返回 shape 错误', async (t) => {
  const cases = [
    { tool: 'napcat_get_status', data: { online: true }, field: 'good' },
    { tool: 'napcat_get_status', data: { online: 'true', good: true }, field: 'online' },
    { tool: 'napcat_get_status', data: { good: true }, field: 'online' },
    { tool: 'napcat_get_login_info', data: { user_id: '10001', nickname: '小冰' }, field: 'user_id' },
    { tool: 'napcat_get_login_info', data: { user_id: null, nickname: '小冰' }, field: 'user_id' },
    { tool: 'napcat_get_login_info', data: { user_id: 10001, nickname: 123 }, field: 'nickname' },
    { tool: 'napcat_get_login_info', data: { user_id: 10001 }, field: 'nickname' },
  ];
  let current = oneBotOk(cases[0].data);
  const mock = await startMockOneBot((record, res) => writeJson(res, 200, current));
  const mcp = await startMcpServer({ NAPCAT_ONEBOT_URL: mock.url, NAPCAT_ONEBOT_TOKEN: SECRET_TOKEN });
  t.after(async () => {
    await mcp.close();
    await mock.close();
  });

  for (const item of cases) {
    current = oneBotOk(item.data);
    const result = await mcp.client.callTool({ name: item.tool, arguments: {} });
    const text = assertToolError(result, new RegExp(`缺少字段 ${item.field}`), [SECRET_TOKEN]);
    assert.match(text, /类型不正确/);
  }
  assert.equal(mock.requests.length, cases.length);
});

test('上游返回重定向时拒绝跟随，且不会请求重定向目标', async (t) => {
  const target = await startMockOneBot((record, res) => writeJson(res, 200, oneBotOk({ online: true, good: true })));
  let redirectStatus = 302;
  const origin = await startMockOneBot((record, res) => {
    res.writeHead(redirectStatus, { location: `${target.url}/get_status`, 'content-type': 'text/plain' });
    res.end('redirect-body-should-not-leak');
  });
  const mcp = await startMcpServer({ NAPCAT_ONEBOT_URL: origin.url, NAPCAT_ONEBOT_TOKEN: SECRET_TOKEN });
  t.after(async () => {
    await mcp.close();
    await origin.close();
    await target.close();
  });

  for (const status of [301, 302, 307, 308]) {
    redirectStatus = status;
    const result = await mcp.client.callTool({ name: 'napcat_get_status', arguments: {} });
    const text = assertToolError(result, new RegExp(`HTTP ${status}`), [SECRET_TOKEN, 'redirect-body-should-not-leak']);
    assert.match(text, /重定向/);
    assert.match(text, /已按策略拒绝/);
  }
  assert.equal(origin.requests.length, 4);
  assert.equal(target.requests.length, 0, '重定向目标不应收到任何请求');
});

test('账号离线时正常返回 online=false，不视为错误', async (t) => {
  let data = { online: false, good: true };
  const mock = await startMockOneBot((record, res) => writeJson(res, 200, oneBotOk(data)));
  const mcp = await startMcpServer({ NAPCAT_ONEBOT_URL: mock.url });
  t.after(async () => {
    await mcp.close();
    await mock.close();
  });

  const offline = await mcp.client.callTool({ name: 'napcat_get_status', arguments: {} });
  assertToolOk(offline, { online: false, good: true });

  data = { online: false, good: false };
  const degraded = await mcp.client.callTool({ name: 'napcat_get_status', arguments: {} });
  assertToolOk(degraded, { online: false, good: false });

  assert.equal(mock.requests.length, 2);
});

test('OneBot 服务不可达时返回脱敏连接错误，不与账号离线混淆', async (t) => {
  // 先占一个回环端口再关闭，得到一个确定无人监听的地址
  const probe = await startMockOneBot(() => {});
  const deadUrl = probe.url;
  await probe.close();

  const mcp = await startMcpServer({ NAPCAT_ONEBOT_URL: deadUrl, NAPCAT_ONEBOT_TOKEN: SECRET_TOKEN });
  t.after(async () => {
    await mcp.close();
  });

  const startedAt = Date.now();
  const result = await mcp.client.callTool({ name: 'napcat_get_status', arguments: {} });
  const elapsed = Date.now() - startedAt;

  const text = assertToolError(
    result,
    /无法连接 OneBot 服务（(ECONNREFUSED|ECONNRESET|EPIPE|EADDRNOTAVAIL|网络错误)）/,
    [SECRET_TOKEN]
  );
  assert.ok(elapsed < 5000, `连接失败应快速返回，实际 ${elapsed}ms`);
  assert.ok(!text.includes('online'), '连接失败不应伪装成账号离线');
  assert.ok(!mcp.stderr().includes(SECRET_TOKEN), '标准错误不应包含令牌');
});

test('缺少或非法 NAPCAT_ONEBOT_URL 时进程以退出码 1 结束且标准输出为空', () => {
  assert.ok(existsSync(CLI_PATH), `缺少构建产物 ${CLI_PATH}，请先执行 pnpm --filter napcat-mcp run build`);
  const baseEnv = { ...process.env };
  delete baseEnv.NAPCAT_ONEBOT_URL;
  delete baseEnv.NAPCAT_ONEBOT_TOKEN;

  const cases = [
    { env: {}, pattern: /缺少环境变量 NAPCAT_ONEBOT_URL/ },
    { env: { NAPCAT_ONEBOT_URL: '   ' }, pattern: /缺少环境变量 NAPCAT_ONEBOT_URL/ },
    { env: { NAPCAT_ONEBOT_URL: 'not-a-url' }, pattern: /不是合法的 URL/ },
    { env: { NAPCAT_ONEBOT_URL: 'ftp://127.0.0.1:3000' }, pattern: /仅支持 http\/https 协议/ },
    { env: { NAPCAT_ONEBOT_URL: 'http://example.com:3000' }, pattern: /仅允许本机回环地址/ },
    { env: { NAPCAT_ONEBOT_URL: 'http://192.168.1.10:3000' }, pattern: /仅允许本机回环地址/ },
    { env: { NAPCAT_ONEBOT_URL: 'http://0.0.0.0:3000' }, pattern: /仅允许本机回环地址/ },
    { env: { NAPCAT_ONEBOT_URL: 'http://localhost.evil.example:3000' }, pattern: /仅允许本机回环地址/ },
    { env: { NAPCAT_ONEBOT_URL: 'http://127.0.0.1.nip.io:3000' }, pattern: /仅允许本机回环地址/ },
  ];

  for (const item of cases) {
    const run = spawnSync(process.execPath, [CLI_PATH], {
      env: { ...baseEnv, ...item.env },
      input: '',
      encoding: 'utf8',
      timeout: 10000,
      windowsHide: true,
    });
    const label = JSON.stringify(item.env.NAPCAT_ONEBOT_URL ?? '(未设置)');
    assert.equal(run.error, undefined, `URL=${label} 启动异常：${run.error?.message ?? ''}`);
    assert.equal(run.status, 1, `URL=${label} 应以退出码 1 结束`);
    assert.equal(run.stdout, '', `URL=${label} 启动失败时标准输出必须为空`);
    assert.match(run.stderr, /^\[napcat-mcp\] /);
    assert.match(run.stderr, item.pattern);
  }
});

test('标准输出只承载 MCP 协议消息，stdin 关闭后进程以退出码 0 结束', async (t) => {
  const mock = await startMockOneBot((record, res) => writeJson(res, 200, oneBotOk({ online: true, good: true })));
  const child = spawn(process.execPath, [CLI_PATH], {
    env: { ...process.env, NAPCAT_ONEBOT_URL: mock.url, NAPCAT_ONEBOT_TOKEN: SECRET_TOKEN },
    stdio: ['pipe', 'pipe', 'pipe'],
    windowsHide: true,
  });

  let stdout = '';
  let stderr = '';
  const lines = [];
  let buffer = '';
  child.stdout.setEncoding('utf8');
  child.stderr.setEncoding('utf8');
  child.stdout.on('data', (chunk) => {
    stdout += chunk;
    buffer += chunk;
    let newline = buffer.indexOf('\n');
    while (newline !== -1) {
      lines.push(buffer.slice(0, newline).replace(/\r$/, ''));
      buffer = buffer.slice(newline + 1);
      newline = buffer.indexOf('\n');
    }
  });
  child.stderr.on('data', (chunk) => {
    stderr += chunk;
  });

  const exited = new Promise((resolve) => {
    child.once('close', (code, signal) => resolve({ code, signal }));
  });
  t.after(async () => {
    if (child.exitCode === null && child.signalCode === null) {
      child.kill();
      await exited;
    }
    await mock.close();
  });

  const send = (message) => child.stdin.write(`${JSON.stringify(message)}\n`);
  const waitForId = async (id) => {
    const deadline = Date.now() + 5000;
    while (Date.now() < deadline) {
      const line = lines.find((item) => {
        try {
          return JSON.parse(item).id === id;
        } catch {
          return false;
        }
      });
      if (line) return JSON.parse(line);
      await delay(20);
    }
    throw new Error(`等待 id=${id} 的响应超时；stdout=${JSON.stringify(stdout)} stderr=${JSON.stringify(stderr)}`);
  };

  send({
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'raw-stdio-test', version: '0.0.0' } },
  });
  const initialized = await waitForId(1);
  assert.equal(initialized.result.serverInfo.name, 'napcat-mcp');
  assert.equal(initialized.result.serverInfo.version, '0.0.1');

  send({ jsonrpc: '2.0', method: 'notifications/initialized' });
  send({ jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} });
  const listed = await waitForId(2);
  assert.deepEqual(listed.result.tools.map((tool) => tool.name), EXPECTED_TOOLS);

  send({ jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'napcat_get_status', arguments: {} } });
  const called = await waitForId(3);
  assert.deepEqual(JSON.parse(called.result.content[0].text), { online: true, good: true });

  // 标准输出每一行都必须是合法的 JSON-RPC 消息，不能混入诊断日志
  assert.equal(lines.length, 3);
  for (const line of lines) {
    assert.equal(JSON.parse(line).jsonrpc, '2.0');
  }
  assert.ok(!stdout.includes('[napcat-mcp]'), '诊断日志不应写入标准输出');
  assert.ok(!stdout.includes(SECRET_TOKEN), '标准输出不应包含令牌');
  assert.match(stderr, /\[napcat-mcp\] stdio 服务已启动/);
  assert.ok(!stderr.includes(SECRET_TOKEN), '标准错误不应包含令牌');
  assert.equal(mock.requests.length, 1);

  // 关闭 stdin 模拟客户端断开，进程应自行退出
  child.stdin.end();
  const { code } = await Promise.race([
    exited,
    delay(5000).then(() => ({ code: 'timeout' })),
  ]);
  assert.equal(code, 0, `stdin 关闭后应以退出码 0 结束，实际：${code}`);
});
