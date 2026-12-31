export interface NodeIShareToWechatService {
  addKernelShareListener (arg1: unknown): unknown;

  removeKernelShareListener (arg1: string | number): unknown;

  isCanShareToWechat (): unknown;

  shareMsgToWechat (arg1: number, arg2: string | number, arg3: number): unknown;
}
