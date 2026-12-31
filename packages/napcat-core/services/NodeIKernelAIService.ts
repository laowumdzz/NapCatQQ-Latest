export interface NodeIKernelAIService {
  resetConversation (arg1: unknown): unknown;

  enterApp (arg1: unknown): unknown;

  fetchSubscribeTaskInfo (arg1: unknown, arg2: number): unknown;

  mutateSubscribeTask (arg1: unknown, arg2: unknown): unknown;

  setSubscribeTaskSwitch (arg1: unknown, arg2: string | number, arg3: number, arg4: boolean): unknown;

  deleteSubscribeTaskSwitch (arg1: unknown, arg2: string | number, arg3: number): unknown;

  appendSubscribeTask (arg1: unknown, arg2: string | number, arg3: string | number, arg4: number): unknown;

  sendAttachMsg (arg1: unknown): unknown;

  sendMultiAttachMsg (arg1: unknown): unknown;

  sendMultiAttachMsgV2 (arg1: unknown): unknown;

  forwardAttachFile (arg1: unknown): unknown;

  preHeatAgentForServer (arg1: unknown): unknown;

  sendTempAIAssistantMsg (arg1: unknown): unknown;

  claimTrial (arg1: unknown): unknown;

  claimScene (arg1: unknown): unknown;
}
