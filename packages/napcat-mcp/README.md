# napcat-mcp

为本机的 MCP 客户端提供 NapCat 查询工具。包内实现了一个独立 Node.js stdio MCP 服务（构建产物 `dist/cli.js`），把已注册的工具调用转发给本机 [OneBot HTTP 服务](../napcat-onebot/network/http-server.ts)。

## 首版方案

客户端通过 [stdio](https://modelcontextprotocol.io/specification/latest/basic/transports) 启动独立的 Node.js 子进程。子进程把已注册的工具调用转成对本机 [OneBot HTTP 服务](../napcat-onebot/network/http-server.ts) 的请求。这样可以直接使用已有的 QQ 登录会话，无需在 MCP 进程中加载 QQNT 或修改 NapCat 的启动流程。

```text
MCP 客户端 ── stdio ──> napcat-mcp ── HTTP POST ──> NapCat OneBot 11
```

首次使用前需在 NapCat 中启用本机 OneBot HTTP 服务并配置令牌。MCP 服务只在调用工具时连接 OneBot，后端离线时仍可列出工具。

| 工具 | OneBot 请求 | 返回给客户端的字段 |
| --- | --- | --- |
| `napcat_get_status` | [POST /get_status](../napcat-onebot/action/system/GetStatus.ts) | `online`、`good` |
| `napcat_get_login_info` | [POST /get_login_info](../napcat-onebot/action/system/GetLoginInfo.ts) | `user_id`、`nickname` |

两个工具均接收空对象，拒绝额外参数。登录信息包含 QQ 号和昵称，仅在明确调用该工具时返回。状态查询成功且 `online=false` 表示账号离线，应与 HTTP 服务不可达区分。

## 使用

先在仓库根目录构建：

```bash
pnpm --filter napcat-mcp run build
```

然后在 MCP 客户端配置里把 `napcat-mcp` 注册为 stdio 服务：

```json
{
  "mcpServers": {
    "napcat": {
      "command": "node",
      "args": ["/path/to/NapCatQQ/packages/napcat-mcp/dist/cli.js"],
      "env": {
        "NAPCAT_ONEBOT_URL": "http://127.0.0.1:3000",
        "NAPCAT_ONEBOT_TOKEN": "在 NapCat 中配置的 OneBot 令牌"
      }
    }
  }
}
```

环境变量说明：

- `NAPCAT_ONEBOT_URL`（必填）：本机 OneBot HTTP 服务地址。仅允许回环地址（`localhost`、`127.x.x.x`、`::1`），非法配置会导致进程以退出码 1 结束。
- `NAPCAT_ONEBOT_TOKEN`（可选）：NapCat OneBot 令牌。配置后以 `Authorization: Bearer <令牌>` 请求头发送。

安全约束：请求不跟随重定向，超时默认 5 秒；工具结果通过 MCP `content` 中的 JSON 字符串返回，请求失败时返回 `isError: true` 和脱敏后的原因（不含令牌与原始响应），未知工具与非法参数在发出 HTTP 请求前被协议层拒绝。标准输出只承载 MCP 协议消息，诊断写入标准错误。

## 开发

包内脚本（在仓库根目录用 `pnpm --filter napcat-mcp run <脚本>` 执行）：

- `build`：用 TypeScript 编译到 `dist/`，入口 `dist/cli.js`。
- `typecheck`：类型检查，不需要启动 QQ。
- `test`：`node --test test/mcp.test.mjs`。

测试不依赖真实 QQ 账号，用本地模拟的 OneBot HTTP 服务覆盖成功、403、超时、非零 `retcode` 与响应字段缺失等场景。

## 后续范围

- **群和好友查询**。先评估 [群列表](../napcat-onebot/action/group/GetGroupList.ts) 的字段筛选和结果上限。[好友列表](../napcat-onebot/action/user/GetFriendList.ts) 会逐个查询好友详情，仅对结果分页无法减少上游请求。需先评估缓存、查询开销和联系人信息的授权范围。
- **消息与管理操作**。首版不读取聊天记录、不发送消息、不提供通用 Action 转发。后续如需开放写操作，先设计目标白名单、逐次确认和重复发送保护。
