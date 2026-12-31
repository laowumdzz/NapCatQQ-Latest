export interface NodeIKernelGProGuildMsgService {
  addKernelGProGuildMsgListener (arg1: unknown): unknown;

  removeKernelGProGuildMsgListener (arg1: string | number): unknown;

  setFocusSession (arg1: unknown, arg2: boolean, arg3: number): unknown;

  enterChannelListPage (arg1: string | number): unknown;

  setYaoGuangSwitch (arg1: number): unknown;

  setVisibleGuildCntInfo (arg1: string | number): unknown;

  getUnreadCntInfoNew (arg1: unknown): unknown;

  getUnreadCntInfosNew (arg1: unknown): unknown;

  getUnreadCntInfo (arg1: unknown): unknown;

  getGuildUnreadCntInfo (arg1: unknown): unknown;

  getGuildUnreadCntTabInfo (arg1: unknown): unknown;

  getAllGuildUnreadCntInfo (): unknown;

  getGuildTabUnreadCntInfo (arg1: number): unknown;

  getSrvNewFeedUnreadCount (arg1: unknown): unknown;

  getAllDirectSessionUnreadCntInfo (): unknown;

  getFirstUnreadCommonMsg (arg1: unknown): unknown;

  getNavigateInfo (arg1: unknown): unknown;

  setGProGuildMsgRead (arg1: string | number): unknown;

  setContactTop (arg1: unknown, arg2: boolean): unknown;

  setGProMsgRead (arg1: unknown): unknown;

  setGProLocalMsgRead (arg1: unknown): unknown;

  setGProAllGuildMsgRead (): unknown;

  setGProAllDirectMsgRead (): unknown;

  getGuildInteractiveNotification (arg1: string | number, arg2: number): unknown;

  enableFilterMsgAbstractNotify (arg1: boolean): unknown;

  getMsgAbstracts (arg1: string | number, arg2: unknown): unknown;

  recallGProMsg (arg1: unknown, arg2: unknown): unknown;

  deleteMsg (arg1: unknown, arg2: unknown): unknown;

  getChannelEventFlow (arg1: unknown): unknown;

  deleteRecallMsg (arg1: unknown, arg2: string | number): unknown;

  deleteRecallMsgForLocal (arg1: unknown, arg2: string | number): unknown;

  setCurOnScreenMsg (arg1: unknown, arg2: number, arg3: unknown): unknown;

  clearGuildReadSceneV2 (arg1: unknown, arg2: number): unknown;

  setGuildHelperNotifySwitch (arg1: number, arg2: number): unknown;

  getGuildHelperNotifySwitch (): unknown;

  setGuildGroupMarkUnreadFlag (arg1: unknown, arg2: boolean): unknown;

  forceShowGuildHelperNode (): unknown;

  setGuildFeedDraft (arg1: string | number, arg2: number, arg3: string | number, arg4: unknown): unknown;

  getGuildFeedDraft (arg1: string | number, arg2: number, arg3: string | number): unknown;

  deleteGuildFeedDraft (arg1: string | number, arg2: number, arg3: string | number): unknown;

  addOrUpdateGuildToMsgList (arg1: unknown): unknown;

  setGProGuildTabRead (): unknown;

  getGlobalRedPointSwitch (): unknown;

  authorizeGuild (arg1: unknown): unknown;

  getGuildAuthStatus (arg1: unknown): unknown;

  deleteGuildTabContacts (arg1: unknown): unknown;

  getGuildContactInfoList (arg1: unknown): unknown;

  getGuildContactInfoByIdList (arg1: unknown): unknown;

  onDestroyGuildContactPage (arg1: unknown): unknown;

  updateGuildAgentMarkdownExtGray (arg1: unknown): unknown;
}
