// OneBot 11 HTTP 客户端。仅允许本机回环地址，禁止跟随重定向，
// 使用 Bearer 请求头鉴权，默认 5 秒超时。错误信息不包含令牌或原始响应。

import http from 'node:http';
import https from 'node:https';

export type OneBotFailureReason =
  | 'invalid-config'
  | 'connect'
  | 'timeout'
  | 'redirect'
  | 'auth'
  | 'http-status'
  | 'invalid-json'
  | 'retcode'
  | 'shape';

/** 脱敏的请求失败。message 可直接返回给 MCP 客户端，reason 供调用方分类。 */
export class OneBotRequestError extends Error {
  readonly reason: OneBotFailureReason;

  constructor (reason: OneBotFailureReason, message: string) {
    super(message);
    this.name = 'OneBotRequestError';
    this.reason = reason;
  }
}

export interface OneBotClientConfig {
  baseUrl: string;
  token?: string;
  timeoutMs?: number;
}

export const DEFAULT_TIMEOUT_MS = 5000;
/** 响应体上限，防止异常后端把进程内存耗尽。 */
const MAX_RESPONSE_BYTES = 1024 * 1024;

function isLoopbackHostname (hostname: string): boolean {
  const host = hostname.replace(/^\[|\]$/g, '').toLowerCase();
  if (host === 'localhost') return true;
  if (host === '::1' || host === '::') return true;
  // 127.0.0.0/8 整段都指向本机
  if (/^127(\.\d{1,3}){3}$/.test(host)) return true;
  return false;
}

/** 校验并规范化服务地址：必须是回环地址上的 http(s) URL。失败抛 OneBotRequestError。 */
export function validateBaseUrl (rawUrl: string): string {
  let url: URL;
  try {
    url = new URL(rawUrl);
  } catch {
    throw new OneBotRequestError('invalid-config', 'NAPCAT_ONEBOT_URL 不是合法的 URL');
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new OneBotRequestError('invalid-config', 'NAPCAT_ONEBOT_URL 仅支持 http/https 协议');
  }
  if (!isLoopbackHostname(url.hostname)) {
    throw new OneBotRequestError('invalid-config', 'NAPCAT_ONEBOT_URL 仅允许本机回环地址（localhost / 127.x.x.x / ::1）');
  }
  // 去掉末尾斜杠，拼接 action 路径时统一处理
  return rawUrl.endsWith('/') ? rawUrl.slice(0, -1) : rawUrl;
}

/** 解析并校验配置：必须是回环地址上的 http(s) URL。失败抛 OneBotRequestError。 */
export function parseOneBotConfig (env: Record<string, string | undefined>): Required<Pick<OneBotClientConfig, 'baseUrl' | 'timeoutMs'>> & Pick<OneBotClientConfig, 'token'> {
  const rawUrl = env['NAPCAT_ONEBOT_URL']?.trim();
  if (!rawUrl) {
    throw new OneBotRequestError('invalid-config', '缺少环境变量 NAPCAT_ONEBOT_URL，无法定位本机 OneBot HTTP 服务');
  }
  const token = env['NAPCAT_ONEBOT_TOKEN']?.trim() || undefined;
  return { baseUrl: validateBaseUrl(rawUrl), token, timeoutMs: DEFAULT_TIMEOUT_MS };
}

interface OneBotEnvelope {
  retcode: unknown;
  data: unknown;
}

export class OneBotClient {
  private readonly baseUrl: string;
  private readonly token?: string;
  private readonly timeoutMs: number;

  constructor (config: OneBotClientConfig) {
    this.baseUrl = validateBaseUrl(config.baseUrl);
    this.token = config.token;
    this.timeoutMs = config.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  }

  /**
   * 调用一个 OneBot 11 HTTP 动作，返回其中的 data 对象（已确认 retcode === 0）。
   * 所有失败都以 OneBotRequestError 抛出，消息已脱敏。
   */
  async callAction (action: string): Promise<Record<string, unknown>> {
    const body = await this.postJson(`${this.baseUrl}/${action}`);
    return body;
  }

  /** 校验 data 里的必填布尔字段并返回。字段缺失或类型不对抛 shape 错误。 */
  expectBoolean (data: Record<string, unknown>, field: string): boolean {
    const value = data[field];
    if (typeof value !== 'boolean') {
      throw new OneBotRequestError('shape', `OneBot 响应缺少字段 ${field} 或类型不正确`);
    }
    return value;
  }

  /** 校验 data 里的必填数值字段并返回。 */
  expectNumber (data: Record<string, unknown>, field: string): number {
    const value = data[field];
    if (typeof value !== 'number' || !Number.isFinite(value)) {
      throw new OneBotRequestError('shape', `OneBot 响应缺少字段 ${field} 或类型不正确`);
    }
    return value;
  }

  /** 校验 data 里的必填字符串字段并返回。 */
  expectString (data: Record<string, unknown>, field: string): string {
    const value = data[field];
    if (typeof value !== 'string') {
      throw new OneBotRequestError('shape', `OneBot 响应缺少字段 ${field} 或类型不正确`);
    }
    return value;
  }

  /** 发送 POST 请求并解析 OneBot 信封，校验 retcode === 0。 */
  private postJson (url: string): Promise<Record<string, unknown>> {
    const target = new URL(url);
    const payload = '{}';
    const headers: Record<string, string> = {
      'content-type': 'application/json',
      'content-length': Buffer.byteLength(payload).toString(),
    };
    if (this.token) {
      headers['authorization'] = `Bearer ${this.token}`;
    }

    return new Promise<Record<string, unknown>>((resolve, reject) => {
      // 按协议选择模块；node:http/https 天然不跟随重定向，3xx 按错误处理
      const transport = target.protocol === 'https:' ? https : http;
      const request = transport.request(target, {
        method: 'POST',
        headers,
      }, (response) => {
        this.handleResponse(response, resolve, reject);
      });

      // 覆盖从连接到响应结束的总时长
      request.setTimeout(this.timeoutMs, () => {
        request.destroy(new OneBotRequestError('timeout', `OneBot 请求超时（${this.timeoutMs}ms）`));
      });
      request.on('error', (error: NodeJS.ErrnoException) => {
        if (error instanceof OneBotRequestError) {
          reject(error);
          return;
        }
        // 只保留错误类别（如 ECONNREFUSED），不透出原始消息
        reject(new OneBotRequestError('connect', `无法连接 OneBot 服务（${error.code ?? '网络错误'}）`));
      });
      request.end(payload);
    });
  }

  private handleResponse (
    response: http.IncomingMessage,
    resolve: (data: Record<string, unknown>) => void,
    reject: (error: Error) => void
  ): void {
    const { statusCode } = response;
    if (statusCode === 403) {
      response.resume();
      reject(new OneBotRequestError('auth', 'OneBot 鉴权失败（HTTP 403），请检查令牌配置'));
      return;
    }
    if (statusCode && statusCode >= 300 && statusCode < 400) {
      response.resume();
      reject(new OneBotRequestError('redirect', `OneBot 服务返回重定向（HTTP ${statusCode}），已按策略拒绝`));
      return;
    }
    if (statusCode !== 200) {
      response.resume();
      reject(new OneBotRequestError('http-status', `OneBot 服务返回异常状态码（HTTP ${statusCode ?? '未知'}）`));
      return;
    }

    const chunks: Buffer[] = [];
    let received = 0;
    response.on('data', (chunk: Buffer) => {
      received += chunk.length;
      if (received > MAX_RESPONSE_BYTES) {
        response.destroy(new OneBotRequestError('http-status', 'OneBot 响应超过大小上限'));
        return;
      }
      chunks.push(chunk);
    });
    response.on('error', (error: NodeJS.ErrnoException) => {
      if (error instanceof OneBotRequestError) {
        reject(error);
        return;
      }
      reject(new OneBotRequestError('connect', `读取 OneBot 响应失败（${error.code ?? '网络错误'}）`));
    });
    response.on('end', () => {
      const text = Buffer.concat(chunks).toString('utf8');
      let envelope: unknown;
      try {
        envelope = JSON.parse(text);
      } catch {
        reject(new OneBotRequestError('invalid-json', 'OneBot 响应不是有效的 JSON'));
        return;
      }
      resolve(this.validateEnvelope(envelope, reject));
    });
  }

  private validateEnvelope (
    envelope: unknown,
    reject: (error: Error) => void
  ): Record<string, unknown> {
    if (typeof envelope !== 'object' || envelope === null) {
      reject(new OneBotRequestError('invalid-json', 'OneBot 响应结构不符合协议'));
      return {};
    }
    const candidate = envelope as Partial<OneBotEnvelope>;
    const { retcode, data } = candidate;
    if (typeof retcode !== 'number' || !Number.isFinite(retcode)) {
      reject(new OneBotRequestError('invalid-json', 'OneBot 响应缺少 retcode 或类型不正确'));
      return {};
    }
    if (retcode !== 0) {
      // 不透出 message/wording，只报告 retcode
      reject(new OneBotRequestError('retcode', `OneBot 动作执行失败（retcode ${retcode}）`));
      return {};
    }
    if (typeof data !== 'object' || data === null || Array.isArray(data)) {
      reject(new OneBotRequestError('shape', 'OneBot 响应缺少 data 对象'));
      return {};
    }
    return data as Record<string, unknown>;
  }
}
