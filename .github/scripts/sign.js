'use strict';

const CONFIG = 'https://qq-web.cdn-go.cn/im.qq.com_new/latest/rainbow/pcConfig.json';
const GET_SIGN = 'https://im.qq.com/http2rpc/gotrpc/noauth/trpc.qqntv2.urlsign.UrlSign/GetSign';

async function fetchJson (url, options) {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(10_000) });
  if (!response.ok) {
    throw new Error(`${new URL(url).pathname} 请求失败，HTTP ${response.status}`);
  }
  return response.json();
}

function packageUrl (input) {
  const url = new URL(input);
  if (url.origin !== 'https://qqdl.gtimg.cn' || url.username || url.password ||
      !url.pathname.startsWith('/qqfile/QQNTV2/') || url.pathname.endsWith('/')) {
    throw new Error('请使用 qqdl.gtimg.cn 上的 NTQQ 安装包地址');
  }
  return url;
}

// 官网先从配置中读取原始地址，再由 GetSign 一次性返回 sign 和 t。
async function signDownload (input) {
  if (input === undefined) {
    const config = await fetchJson(`${CONFIG}?t=${Date.now()}`);
    input = config?.Linux?.x64DownloadUrl?.deb;
    if (!input) throw new Error('官网配置中没有 Linux x64 deb 下载地址');
  }

  const target = packageUrl(input);
  target.search = '';
  target.hash = '';

  const result = await fetchJson(GET_SIGN, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-oidb': JSON.stringify({ uint32_command: '0x9b8e', uint32_service_type: 1 }),
    },
    body: JSON.stringify({ url: target.href }),
  });
  if (result?.retcode !== 0 || !result.data?.url) {
    const reason = result?.error?.message || result?.message || '没有返回下载地址';
    throw new Error(`GetSign 失败（retcode=${result?.retcode}）${reason}`);
  }

  const signed = packageUrl(result.data.url);
  if (signed.pathname !== target.pathname) {
    throw new Error('GetSign 返回的安装包路径与请求不一致');
  }
  const sign = signed.searchParams.get('sign');
  const t = signed.searchParams.get('t');
  if (!/^[0-9a-f]{32}$/i.test(sign) || !/^\d+$/.test(t) || !Number.isSafeInteger(Number(t))) {
    throw new Error('GetSign 返回的 sign 或 t 格式异常');
  }
  return { url: signed.href, sign, t: Number(t) };
}

// noinspection JSUnusedGlobalSymbols
module.exports = { signDownload };
