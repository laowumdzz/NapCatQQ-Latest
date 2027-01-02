// 首版只读工具清单与字段裁剪规则。MCP 注册逻辑见 server.ts，进程入口见 cli.ts。
import type { OneBotClient } from './onebot.js';

export const plannedTools = {
  napcat_get_status: 'get_status',
  napcat_get_login_info: 'get_login_info',
} as const;

/** 服务名与版本，随 MCP initialize 响应上报。 */
export const SERVER_NAME = 'napcat-mcp';
export const SERVER_VERSION = '0.0.1';

export interface ToolCatalogEntry {
  /** MCP 工具名 */
  name: string;
  /** 面向 MCP 客户端的中文说明 */
  description: string;
  /** 对应的 OneBot 11 动作名 */
  action: string;
  /** 调用 OneBot 并把响应裁剪成对客户端可见的字段 */
  run: (client: OneBotClient) => Promise<Record<string, unknown>>;
}

export const toolCatalog: ToolCatalogEntry[] = [
  {
    name: 'napcat_get_status',
    description: '获取 NapCat 登录账号的在线状态。返回布尔值 online（账号是否在线）和 good（服务状态是否良好）。账号离线时会正常返回 online=false，与服务不可达不同。',
    action: 'get_status',
    run: async (client) => {
      const data = await client.callAction('get_status');
      return {
        online: client.expectBoolean(data, 'online'),
        good: client.expectBoolean(data, 'good'),
      };
    },
  },
  {
    name: 'napcat_get_login_info',
    description: '获取 NapCat 当前登录的 QQ 账号信息。返回 user_id（QQ 号，数字）和 nickname（昵称）。仅在明确调用本工具时返回。',
    action: 'get_login_info',
    run: async (client) => {
      const data = await client.callAction('get_login_info');
      return {
        user_id: client.expectNumber(data, 'user_id'),
        nickname: client.expectString(data, 'nickname'),
      };
    },
  },
];
