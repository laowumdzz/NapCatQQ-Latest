export interface NodeIKernelGuildMsgService {
  addKernelGuildMsgListener (arg1: unknown): unknown;

  removeKernelGuildMsgListener (arg1: string | number): unknown;

  startGuildMsgSync (): unknown;

  isGuildChannelSync (arg1: unknown): unknown;

  setFocusOnGuild (arg1: boolean): unknown;

  getMsgsBySeqRange (arg1: unknown, arg2: string | number, arg3: string | number): unknown;

  getMsgsBySeqList (arg1: unknown, arg2: unknown): unknown;

  onScenesChangeForSilenceMode (arg1: number): unknown;

  getAllJoinGuildCnt (): unknown;

  setGroupGuildMsgRead (arg1: unknown, arg2: unknown, arg3: boolean, arg4: boolean): unknown;

  getGuildGroupTransData (arg1: unknown): unknown;

  setGroupGuildBubbleRead (arg1: unknown): unknown;

  getGuildGroupBubble (arg1: unknown, arg2: boolean): unknown;

  fetchGroupGuildUnread (arg1: unknown, arg2: boolean): unknown;

  setGroupGuildFlag (arg1: number): unknown;

  setGuildUDCFlag (arg1: number): unknown;

  setGuildTabUserFlag (arg1: number): unknown;

  setBuildMode (arg1: number): unknown;

  setConfigurationServiceData (arg1: unknown): unknown;

  getMsgAbstractList (arg1: unknown, arg2: unknown): unknown;

  getMsgAbstractListBySeqRange (arg1: unknown, arg2: string | number, arg3: string | number): unknown;

  refreshMsgAbstracts (arg1: string | number, arg2: unknown): unknown;

  refreshMsgAbstractsByGuildIds (arg1: unknown): unknown;

  getChannelFreqLimitInfo (arg1: unknown): unknown;

  insertGameResultAsMsgToDb (arg1: unknown): unknown;

  getGuestMsgAbstracts (arg1: string | number, arg2: unknown, arg3: number): unknown;

  getGuestMsgByRange (arg1: unknown, arg2: string | number, arg3: number, arg4: boolean, arg5: number): unknown;

  getGuestMsgAbstractByRange (arg1: unknown, arg2: string | number, arg3: number, arg4: boolean, arg5: number): unknown;

  sendSummonMsg (arg1: unknown, arg2: unknown, arg3: unknown): unknown;

  getGuildMsgAbFlag (): unknown;

  setAllGuildMsgRead (): unknown;

  getMsgAbstractByMsgRecord (arg1: unknown): unknown;

  getAioFirstViewLatestMsgsForAioPopup (arg1: unknown, arg2: number): unknown;
}
