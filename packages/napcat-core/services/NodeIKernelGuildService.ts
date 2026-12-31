export interface NodeIKernelGuildService {
  addKernelGuildListener (arg1: unknown): unknown;

  removeKernelGuildListener (arg1: unknown): unknown;

  /**
   * wrapper.node 中注册为 static (挂在构造函数上, 不在实例原型上)
   */
  preloadInitJni (): unknown;

  loadGuildAndChannels (arg1: boolean): unknown;

  refreshGuildList (arg1: boolean): unknown;

  refreshGuildInfo (arg1: string | number, arg2: boolean, arg3: number): unknown;

  refreshGuildInfoOnly (arg1: string | number, arg2: boolean, arg3: number): unknown;

  refreshChannelInfo (arg1: string | number, arg2: string | number, arg3: number, arg4: boolean): unknown;

  getGuildAndChannelListFromCache (): unknown;

  fetchGuildInfo (arg1: string | number, arg2: number): unknown;

  fetchChannelInfo (arg1: string | number, arg2: string | number, arg3: number): unknown;

  fetchChannelInfoWithCategory (arg1: string | number, arg2: string | number, arg3: number): unknown;

  loadUserList (arg1: string | number, arg2: string | number): unknown;

  fetchUserList (arg1: string | number, arg2: string | number, arg3: number): unknown;

  getUserList (arg1: string | number, arg2: string | number, arg3: boolean, arg4: number): unknown;

  loadUserInfo (arg1: string | number, arg2: unknown): unknown;

  fetchUserInfo (arg1: string | number, arg2: string | number, arg3: unknown, arg4: number): unknown;

  addGuilds (arg1: unknown, arg2: unknown): unknown;

  addGuildWithOption (arg1: unknown): unknown;

  removeGuild (arg1: unknown): unknown;

  destroyGuild (arg1: string | number): unknown;

  kickGuildUser (arg1: string | number, arg2: unknown, arg3: boolean, arg4: unknown): unknown;

  createChannelWithId (arg1: string | number, arg2: unknown, arg3: string | number, arg4: unknown, arg5: unknown, arg6: unknown): unknown;

  removeChannel (arg1: unknown): unknown;

  onServerPushMsg (arg1: number, arg2: number, arg3: unknown, arg4: unknown): unknown;

  createGuild (arg1: unknown): unknown;

  getFriendsInGuild (arg1: unknown): unknown;

  inviteJoinSingleGuild (arg1: unknown): unknown;

  setGuildAdmin (arg1: string | number, arg2: string | number, arg3: boolean): unknown;

  setGuildName (arg1: string | number, arg2: string | number): unknown;

  setGuildRulesDirect (arg1: string | number, arg2: unknown): unknown;

  changeGuildAllowSearch (arg1: string | number, arg2: boolean): unknown;

  setChannelName (arg1: string | number, arg2: string | number, arg3: string | number): unknown;

  customChannelMsgNotifyType (arg1: string | number, arg2: string | number, arg3: number): unknown;

  batchUpdateChannelsMsgNotifyType (arg1: string | number, arg2: unknown): unknown;

  getGuildMemberNum (arg1: string | number): unknown;

  setChannelSpeakerPerm (arg1: string | number, arg2: string | number, arg3: number): unknown;

  setChannelBannedSpeak (arg1: string | number, arg2: string | number, arg3: number): unknown;

  fetchChannelVisibleRoleList (arg1: string | number, arg2: string | number): unknown;

  fetchChannelVisibleAllMemberList (arg1: string | number, arg2: string | number, arg3: number, arg4: unknown): unknown;

  fetchChannelVisibleMemberList (arg1: string | number, arg2: string | number, arg3: number, arg4: unknown): unknown;

  fetchChannelInvisibleRoleList (arg1: string | number, arg2: string | number): unknown;

  fetchChannelInvisibleMemberList (arg1: string | number, arg2: string | number, arg3: number, arg4: unknown): unknown;

  fetchVisibleMemberListByTinyId (arg1: string | number, arg2: string | number, arg3: unknown, arg4: number): unknown;

  fetchChannelSpeakableRoleList (arg1: string | number, arg2: string | number): unknown;

  fetchChannelSpeakableMemberList (arg1: string | number, arg2: string | number, arg3: number, arg4: unknown): unknown;

  fetchChannelUnspeakableRoleList (arg1: string | number, arg2: string | number): unknown;

  fetchChannelUnspeakableMemberList (arg1: string | number, arg2: string | number, arg3: number, arg4: unknown): unknown;

  fetchChannelLiveableRoleList (arg1: string | number, arg2: string | number): unknown;

  fetchChannelLiveableMemberList (arg1: string | number, arg2: string | number, arg3: number, arg4: unknown): unknown;

  fetchChannelUnlivableRoleList (arg1: string | number, arg2: string | number): unknown;

  fetchChannelUnlivableMemberList (arg1: string | number, arg2: string | number, arg3: number, arg4: unknown): unknown;

  fetchChannelAuthControlRoleList (arg1: string | number, arg2: string | number, arg3: number): unknown;

  fetchChannelAuthControlMemberList (arg1: string | number, arg2: string | number, arg3: number, arg4: unknown, arg5: number): unknown;

  fetchChannelAuthControlUnableMemberList (arg1: string | number, arg2: string | number, arg3: number, arg4: unknown, arg5: number): unknown;

  GetMemberInfoByOpenId (arg1: string | number, arg2: string | number, arg3: boolean, arg4: boolean): unknown;

  setNickName (arg1: string | number, arg2: boolean): unknown;

  setGender (arg1: number): unknown;

  setLocation (arg1: unknown): unknown;

  setHeader (arg1: string | number): unknown;

  setGuildHeader (arg1: string | number, arg2: string | number): unknown;

  fetchInviteInfo (arg1: string | number): unknown;

  fetchShareInfo0x10c3 (arg1: string | number, arg2: string | number, arg3: unknown): unknown;

  fetchInviteInfo_0x10b4 (arg1: string | number, arg2: string | number, arg3: string | number, arg4: number): unknown;

  fetchRemainAtSetInfo (arg1: string | number): unknown;

  decodeInviteJumpInfo (arg1: string | number): unknown;

  /**
   * wrapper.node 中注册为 static (挂在构造函数上, 不在实例原型上)
   */
  getFullAvatarUrl (arg1: string | number, arg2: number): unknown;

  /**
   * wrapper.node 中注册为 static (挂在构造函数上, 不在实例原型上)
   */
  getFullAvatarPendantUrl (arg1: string | number): unknown;

  LoadGuildUserProfileInfo (arg1: string | number, arg2: string | number): unknown;

  fetchMyCreateGuilds (): unknown;

  refreshGuildUserProfileInfo (arg1: string | number, arg2: string | number, arg3: string | number, arg4: number): unknown;

  refreshGuildUserProfileInfoV2 (arg1: unknown): unknown;

  fetchUserProfileInfo (arg1: unknown): unknown;

  /**
   * wrapper.node 中注册为 static (挂在构造函数上, 不在实例原型上)
   */
  setSdkLoggerLevel (arg1: number): unknown;

  setSelfTinyId (arg1: string | number): unknown;

  setOnLogin (): unknown;

  fetchGuildInfoByAppIdentity (arg1: unknown, arg2: string | number, arg3: string | number): unknown;

  startHeartbeat (arg1: string | number, arg2: string | number): unknown;

  enterAudioChannel (arg1: string | number, arg2: string | number, arg3: number): unknown;

  exitAudioChannel (arg1: string | number, arg2: string | number): unknown;

  fetchAudioChannelUserList (arg1: string | number, arg2: string | number): unknown;

  batchFetchAudioChannelSimpleUserList (arg1: string | number, arg2: unknown, arg3: boolean): unknown;

  kickAudioChannelUsers (arg1: string | number, arg2: string | number, arg3: unknown): unknown;

  setUserMuteSeatInGuild (arg1: string | number, arg2: string | number, arg3: string | number, arg4: boolean): unknown;

  setUserVoicelessToMe (arg1: string | number, arg2: boolean): unknown;

  setUserScreenSharedInGuild (arg1: string | number, arg2: string | number, arg3: string | number, arg4: boolean): unknown;

  setUserPermissionInGuild (arg1: string | number, arg2: string | number, arg3: string | number, arg4: boolean): unknown;

  setScreenSharedInGuild (arg1: string | number, arg2: string | number, arg3: boolean): unknown;

  authScreenShared (arg1: string | number, arg2: string | number): unknown;

  setChannelCategoryWithId (arg1: string | number, arg2: string | number, arg3: string | number): unknown;

  createChannelCategoryWithId (arg1: string | number, arg2: string | number): unknown;

  removeChannelCategoryWithId (arg1: string | number, arg2: string | number, arg3: boolean): unknown;

  changeChannelCategoryNameWithId (arg1: string | number, arg2: string | number, arg3: string | number): unknown;

  setChannelCategoryOrderWithId (arg1: string | number, arg2: unknown): unknown;

  setChannelCategoryOrder (arg1: unknown): unknown;

  setChannelCategoryInfoWithId (arg1: string | number, arg2: unknown, arg3: unknown): unknown;

  setCategoryFolded (arg1: string | number, arg2: string | number, arg3: boolean): unknown;

  batchSetCategoryFolded (arg1: string | number, arg2: unknown): unknown;

  setJumpToCategory (arg1: unknown): unknown;

  getJumpToCategory (arg1: string | number): unknown;

  fetchChannelList (arg1: unknown): unknown;

  fetchGuestGuild (arg1: string | number, arg2: boolean, arg3: number): unknown;

  fetchRecommendChannel (arg1: number, arg2: number): unknown;

  setGuildMemberName (arg1: string | number, arg2: string | number): unknown;

  fetchGuestGuildInfoForBlackJudge (arg1: string | number, arg2: string | number, arg3: number, arg4: number, arg5: string | number): unknown;

  fetchGuestGuildInfoWithChannelList (arg1: number, arg2: unknown): unknown;

  fetchGuildWithChannels (arg1: number, arg2: unknown, arg3: unknown): unknown;

  setGuildProfile (arg1: string | number, arg2: string | number): unknown;

  setGuildQRCodePeriod (arg1: string | number, arg2: number): unknown;

  setGuildQRCodeSwitch (arg1: string | number, arg2: number): unknown;

  setGuildAuditInfo (arg1: unknown): unknown;

  setGuildVisibilityForVisitor (arg1: string | number, arg2: boolean): unknown;

  setGuildNeedRealNameForVisitor (arg1: string | number, arg2: boolean): unknown;

  batchSetGuildInfoIntField (arg1: string | number, arg2: unknown): unknown;

  batchSetGuildInfoBoolField (arg1: string | number, arg2: unknown): unknown;

  setGuildNumSearchSwitch (arg1: string | number, arg2: number): unknown;

  setTopicSquareEntranceSwitch (arg1: string | number, arg2: boolean): unknown;

  fetchJoinGuildOption (arg1: unknown): unknown;

  setJoinGuildOption (arg1: unknown): unknown;

  fetchAddGuildOption (arg1: string | number, arg2: number): unknown;

  setAddGuildOption (arg1: string | number, arg2: number, arg3: string | number, arg4: string | number): unknown;

  queryApplyAddGuildStatus (arg1: string | number): unknown;

  initGetNoticeList (arg1: number, arg2: string | number, arg3: boolean): unknown;

  getMoreNoticeList (arg1: number, arg2: string | number, arg3: number): unknown;

  dealNotice (arg1: string | number, arg2: string | number): unknown;

  deleteSystemNoticeMessage (arg1: unknown): unknown;

  fetchChannelListState (arg1: unknown): unknown;

  fetchGuildActiveLiveChannelNum (arg1: unknown): unknown;

  getAppAuthorizationInfo (arg1: number, arg2: number): unknown;

  appAuthorization (arg1: number): unknown;

  getAppRoleList (arg1: number, arg2: string | number, arg3: unknown): unknown;

  bindAppRole (arg1: number, arg2: string | number, arg3: number): unknown;

  setUIData (arg1: string | number, arg2: string | number): unknown;

  getUIData (arg1: string | number): unknown;

  setShowPresence (arg1: number, arg2: boolean): unknown;

  setShowArchive (arg1: number, arg2: boolean): unknown;

  setGuildCoverFontColorId (arg1: string | number, arg2: number): unknown;

  setGuildListSort (arg1: unknown): unknown;

  setGuildListTop (arg1: string | number, arg2: number, arg3: number): unknown;

  setGuildWeakNotifyDisplay (arg1: string | number, arg2: number): unknown;

  setGuildUnNotifyFlag (arg1: string | number, arg2: number): unknown;

  setGuildCommonUnNotifyFlag (arg1: string | number, arg2: number, arg3: number): unknown;

  /**
   * wrapper.node 中注册为 static (挂在构造函数上, 不在实例原型上)
   */
  lz4DecompressBuf (arg1: unknown): unknown;

  setLiveChannelAnchorList (arg1: string | number, arg2: string | number, arg3: unknown, arg4: unknown): unknown;

  fetchLiveChannelAnchorList (arg1: string | number, arg2: string | number): unknown;

  fetchLiveRoomInfo (arg1: unknown): unknown;

  fetchLiveChannelBannedUserList (arg1: string | number, arg2: string | number, arg3: string | number): unknown;

  setLiveChannelBannedUser (arg1: string | number, arg2: string | number, arg3: string | number, arg4: string | number, arg5: number): unknown;

  removeBanBeforeBroadcast (arg1: string | number, arg2: string | number): unknown;

  terminateLiveStream (arg1: string | number, arg2: string | number, arg3: number, arg4: number): unknown;

  requestBeginBroadcast (arg1: string | number, arg2: string | number, arg3: string | number, arg4: number, arg5: unknown): unknown;

  fetchIsLiveChannelOpen (arg1: string | number): unknown;

  getUserLiveInfo (arg1: number): unknown;

  setUserLiveInfo (arg1: number, arg2: string | number, arg3: string | number, arg4: number): unknown;

  domainResolveByLocalDns (arg1: string | number): unknown;

  fetchIsVoiceChannelOpen (arg1: string | number): unknown;

  fetchSpecifiedTypeChannelOpenState (arg1: string | number, arg2: string | number): unknown;

  fetchSpecifiedTypeChannelsOpenState (arg1: string | number, arg2: unknown, arg3: number): unknown;

  loginLive (): unknown;

  audienceEnterRoom (arg1: unknown): unknown;

  audienceLeaveRoom (arg1: string | number): unknown;

  fetchEndPageMessage (arg1: string | number): unknown;

  fetchAnchorPreparePage (arg1: unknown): unknown;

  setAnchorRoomInfo (arg1: unknown): unknown;

  anchorEnterRoom (arg1: unknown): unknown;

  anchorLeaveRoom (): unknown;

  queryRealNameAuthStatus (): unknown;

  fetchCurrentLiveRoomInfo (arg1: string | number): unknown;

  DownloadBroadcastHelper (): unknown;

  CancelDownloadBroadcastHelper (): unknown;

  InstallBroadcastHelper (): unknown;

  startAnchorBroadcast (arg1: string | number, arg2: string | number, arg3: string | number, arg4: string | number, arg5: number): unknown;

  setWindowFliter (arg1: unknown): unknown;

  popChatWindow (): unknown;

  implantChatWindow (arg1: string | number): unknown;

  activeBroadcast (): unknown;

  startPush (): unknown;

  endPush (): unknown;

  fetchIsStartBroadcastVisible (arg1: string | number): unknown;

  getRtmpPushUrl (): unknown;

  checkUserBannedSpeakInChannel (arg1: string | number, arg2: string | number, arg3: string | number): unknown;

  fetchLiveSecurityTips (): unknown;

  reportShareInfo (arg1: string | number, arg2: string | number, arg3: number, arg4: string | number, arg5: number): unknown;

  queryTinyIdByLiveUID (arg1: unknown): unknown;

  searchBlackUserFromServer (arg1: unknown): unknown;

  searchGuildMembersBySourceId (arg1: unknown): unknown;

  loadAllMemberList (arg1: string | number, arg2: string | number): unknown;

  loadNextPageMemberList (arg1: string | number, arg2: string | number, arg3: boolean, arg4: unknown, arg5: number): unknown;

  loadMemberListByIndex (arg1: string | number, arg2: string | number, arg3: string | number): unknown;

  getRoleInfo (arg1: string | number, arg2: string | number): unknown;

  getGuildRoleLimit (arg1: string | number): unknown;

  getMemberTopRoleInfo (arg1: string | number, arg2: string | number, arg3: string | number, arg4: string | number, arg5: number): unknown;

  getMemberLevelRoleInfo (arg1: string | number, arg2: string | number, arg3: string | number): unknown;

  createRole (arg1: string | number, arg2: unknown, arg3: unknown): unknown;

  deleteRole (arg1: string | number, arg2: string | number): unknown;

  setRoleInfo (arg1: string | number, arg2: string | number, arg3: unknown): unknown;

  setRoleOrder (arg1: string | number, arg2: unknown): unknown;

  setRoleMembers (arg1: string | number, arg2: string | number, arg3: string | number, arg4: string | number, arg5: unknown, arg6: unknown): unknown;

  setMemberRoles (arg1: string | number, arg2: string | number, arg3: string | number, arg4: string | number, arg5: unknown, arg6: unknown): unknown;

  fetchRoleListWithFilter (arg1: string | number, arg2: number, arg3: number): unknown;

  fetchRoleListWithoutLevelRoleWithFilter (arg1: string | number, arg2: number, arg3: number): unknown;

  getGuildPermission (arg1: string | number): unknown;

  getCategoryPermission (arg1: string | number, arg2: string | number): unknown;

  getChannelPermission (arg1: string | number, arg2: string | number): unknown;

  getRolePermission (arg1: string | number, arg2: string | number): unknown;

  fetchLevelRolePermissions (arg1: string | number, arg2: number): unknown;

  fetchRoleWithPermission (arg1: string | number, arg2: string | number, arg3: number): unknown;

  fetchRoleListWithPermission (arg1: string | number, arg2: number): unknown;

  fetchRole (arg1: string | number, arg2: string | number, arg3: number, arg4: boolean): unknown;

  fetchMemberRoles (arg1: string | number, arg2: string | number, arg3: string | number, arg4: number): unknown;

  fetchRoleMembers (arg1: string | number, arg2: string | number, arg3: string | number, arg4: string | number, arg5: string | number, arg6: number): unknown;

  fetchNonRoleMembers (arg1: string | number, arg2: string | number, arg3: string | number, arg4: string | number, arg5: string | number, arg6: number, arg7: number): unknown;

  fetchMemberListWithRole (arg1: string | number, arg2: string | number, arg3: string | number, arg4: string | number, arg5: number, arg6: number): unknown;

  fetchMemberListForFeed (arg1: unknown): unknown;

  fetchMemberListForGuildGroup (arg1: unknown): unknown;

  fetchMemberListWithRoleCookie (arg1: string | number, arg2: string | number, arg3: string | number, arg4: string | number, arg5: number, arg6: string | number, arg7: number): unknown;

  loadMemberRoles (arg1: string | number, arg2: string | number): unknown;

  getBindClientService (arg1: number, arg2: number, arg3: unknown): unknown;

  getUnBindClientService (arg1: unknown): unknown;

  getUnBindClientServiceV2 (arg1: unknown): unknown;

  setClientShowConfig (arg1: number, arg2: number, arg3: number): unknown;

  setChannelSlowMode (arg1: string | number, arg2: string | number, arg3: number): unknown;

  setChannelTopMsg (arg1: string | number, arg2: string | number, arg3: string | number, arg4: number): unknown;

  cancelChannelTopMsg (arg1: string | number, arg2: string | number, arg3: unknown): unknown;

  closeChannelTopMsg (arg1: string | number, arg2: string | number): unknown;

  getChannelTopMsgState (arg1: string | number, arg2: string | number): unknown;

  getChannelTopMsgFlashState (arg1: string | number, arg2: string | number, arg3: string | number): unknown;

  setGuildGlobalBanner (arg1: unknown): unknown;

  deleteGuildGlobalBanner (arg1: unknown): unknown;

  getGuildGlobalBanner (arg1: string | number): unknown;

  removeGuildGlobalBanner (arg1: string | number): unknown;

  getGuildCreatorTasks (arg1: string | number, arg2: boolean): unknown;

  setGuildCreatorTaskSkipStatus (arg1: string | number): unknown;

  createDirectMsgSession (arg1: unknown): unknown;

  setDirectMsgStatus (arg1: number, arg2: number): unknown;

  setDirectMsgBlack (arg1: string | number, arg2: boolean): unknown;

  setDirectMsgNotify (arg1: string | number, arg2: boolean): unknown;

  setDirectMsgNotifyForGuild (arg1: number, arg2: boolean): unknown;

  fetchDirectMsgStatus (): unknown;

  fetchDirectMsgBlack (arg1: string | number): unknown;

  fetchNewestNotice (arg1: number, arg2: string | number): unknown;

  fetchComments (arg1: string | number, arg2: string | number, arg3: string | number, arg4: string | number, arg5: string | number, arg6: string | number): unknown;

  fetchLatestComments (arg1: string | number, arg2: string | number, arg3: string | number, arg4: string | number): unknown;

  updateForumChannelSortMode (arg1: string | number, arg2: string | number, arg3: number): unknown;

  reportFeedShareData (arg1: string | number, arg2: string | number, arg3: number, arg4: unknown, arg5: number, arg6: unknown): unknown;

  subscribePolling (arg1: string | number, arg2: number): unknown;

  subscribePollingChannels (arg1: unknown): unknown;

  ubSubscribePollingChannels (arg1: unknown): unknown;

  unSubscribePollingChannelsByPollType (arg1: number): unknown;

  unsubscribePolling (arg1: string | number): unknown;

  subscribePollingSchedule (arg1: unknown): unknown;

  refreshPollingData (arg1: string | number, arg2: string | number, arg3: number): unknown;

  setGuildShutUp (arg1: string | number, arg2: string | number): unknown;

  setMemberShutUp (arg1: string | number, arg2: string | number, arg3: string | number): unknown;

  tryUnmuteMicrophone (arg1: string | number, arg2: string | number, arg3: boolean): unknown;

  voiceChannelAuth_0x10b6 (arg1: string | number, arg2: string | number, arg3: number, arg4: boolean, arg5: number): unknown;

  voiceSmobaGameDissmissRoom (arg1: unknown): unknown;

  voiceSmobaGameKickOutRoom (arg1: unknown): unknown;

  createScheduleLimitQuery (arg1: string | number): unknown;

  createSchedule (arg1: string | number, arg2: string | number, arg3: unknown): unknown;

  editSchedule (arg1: string | number, arg2: string | number, arg3: unknown, arg4: number): unknown;

  getScheduleDetail (arg1: string | number, arg2: string | number, arg3: string | number): unknown;

  getScheduleList (arg1: string | number, arg2: string | number, arg3: string | number): unknown;

  getScheduleListNew (arg1: string | number, arg2: string | number, arg3: number, arg4: string | number, arg5: string | number): unknown;

  getSchedulesStatus (arg1: string | number, arg2: string | number, arg3: string | number, arg4: string | number): unknown;

  modifyScheduleInviteStatus (arg1: string | number, arg2: string | number, arg3: string | number, arg4: number): unknown;

  getScheduleUsers (arg1: string | number, arg2: string | number, arg3: string | number, arg4: number, arg5: unknown): unknown;

  sendScheduleArkMessage (arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: string | number, arg6: number, arg7: string | number, arg8: string | number, arg9: string | number, arg10: unknown): unknown;

  createScheduleV2 (arg1: unknown): unknown;

  editScheduleV2 (arg1: unknown): unknown;

  modifyScheduleInviteStatusV2 (arg1: unknown): unknown;

  checkFeedAbstractInfo (arg1: unknown): unknown;

  decodeScheduleInfo (arg1: unknown): unknown;

  decodeGProLiveRoomInfo (arg1: unknown): unknown;

  searchGuild (arg1: string | number, arg2: unknown, arg3: number, arg4: number, arg5: number): unknown;

  fetchPskey (arg1: unknown): unknown;

  searchUnion (arg1: string | number, arg2: unknown, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number): unknown;

  searchChannelContent (arg1: string | number, arg2: string | number, arg3: string | number, arg4: unknown, arg5: unknown, arg6: unknown): unknown;

  searchGuildContent (arg1: unknown): unknown;

  getGuildFeedsValidCalendar (arg1: unknown): unknown;

  makeAISearchShareImageAddHiddenLabel (arg1: unknown): unknown;

  getGuildSearch (arg1: unknown): unknown;

  getGuildSearchNetSugWords (arg1: unknown): unknown;

  getGuildSearchTabs (arg1: unknown): unknown;

  searchGuildFeeds (arg1: unknown): unknown;

  setUserType (arg1: string | number): unknown;

  reportUserViewGuild (arg1: unknown, arg2: string | number, arg3: string | number, arg4: number): unknown;

  setChannelVisible (arg1: string | number, arg2: string | number, arg3: number): unknown;

  getGuildShowWeakNotify (arg1: string | number): unknown;

  setChannelVisibleMemberList (arg1: string | number, arg2: string | number, arg3: unknown, arg4: unknown): unknown;

  setChannelVisibleRoleList (arg1: string | number, arg2: string | number, arg3: unknown, arg4: unknown): unknown;

  setChannelSpeakable (arg1: string | number, arg2: string | number, arg3: number): unknown;

  setChannelSpeakableMemberList (arg1: string | number, arg2: string | number, arg3: unknown, arg4: unknown): unknown;

  setChannelSpeakableRoleList (arg1: string | number, arg2: string | number, arg3: unknown, arg4: unknown): unknown;

  setChannelLiveable (arg1: string | number, arg2: string | number, arg3: number): unknown;

  setChannelLiveableMemberList (arg1: string | number, arg2: string | number, arg3: unknown, arg4: unknown): unknown;

  setChannelLiveableRoleList (arg1: string | number, arg2: string | number, arg3: unknown, arg4: unknown): unknown;

  setChannelAuthControlMemberList (arg1: string | number, arg2: string | number, arg3: unknown, arg4: unknown, arg5: number): unknown;

  setChannelAuthControlRoleList (arg1: string | number, arg2: string | number, arg3: unknown, arg4: unknown, arg5: number): unknown;

  setChannelAuthControl (arg1: string | number, arg2: string | number, arg3: number, arg4: number): unknown;

  fetchChannelUserPermission (arg1: string | number, arg2: string | number, arg3: number): unknown;

  fetchOtherChannelUserPermission (arg1: string | number, arg2: string | number, arg3: string | number, arg4: number, arg5: number): unknown;

  fetchChannelAdminInfoList (arg1: string | number, arg2: string | number): unknown;

  fetchCategoryAdminInfoList (arg1: unknown): unknown;

  setRoleChannels (arg1: string | number, arg2: string | number, arg3: number, arg4: unknown, arg5: unknown): unknown;

  fetchJubaoMsgResId (arg1: string | number, arg2: string | number, arg3: string | number): unknown;

  fetchJubaoMsgsResId (arg1: string | number, arg2: string | number, arg3: unknown): unknown;

  getAtMemberList (arg1: string | number, arg2: string | number): unknown;

  searchMsgSeqsFromServer (arg1: unknown): unknown;

  removeMemberFromGuildBlackList (arg1: string | number, arg2: unknown, arg3: string | number): unknown;

  fetchGuildBlackList (arg1: string | number, arg2: string | number, arg3: unknown): unknown;

  getGuildRecommend (arg1: unknown, arg2: number): unknown;

  getBlockRecGuilds (arg1: unknown): unknown;

  getCategoryGuilds (arg1: unknown): unknown;

  getRecommendForIntro (arg1: unknown): unknown;

  getDiscoverAudioVideoInfos (arg1: unknown): unknown;

  getAssociativeWords (arg1: string | number): unknown;

  fetchGuildSearchSwitch (arg1: string | number): unknown;

  fetchGuildSpeakableRule (arg1: string | number): unknown;

  fetchGuildSpeakableRoleList (arg1: string | number, arg2: boolean): unknown;

  fetchGuildSpeakableMemberList (arg1: string | number, arg2: boolean, arg3: number, arg4: unknown): unknown;

  setGuildSpeakableRule (arg1: string | number, arg2: unknown): unknown;

  setGuildSpeakableRoleList (arg1: string | number, arg2: unknown, arg3: unknown): unknown;

  setGuildSpeakableMemberList (arg1: string | number, arg2: unknown, arg3: unknown): unknown;

  beforehandGetGuildSpeakPermission (arg1: string | number, arg2: number): unknown;

  getGuildSpeakPermission (arg1: string | number, arg2: number): unknown;

  getFaceAuthInfo (): unknown;

  fetchGuildSpeakableThreshold (arg1: string | number): unknown;

  setGuildSpeakableThreshold (arg1: string | number, arg2: unknown): unknown;

  isQQMsgListReady (): unknown;

  getQQMsgListGuilds (): unknown;

  setQQMsgListGuild (arg1: string | number, arg2: number, arg3: number): unknown;

  pinGuildGroupInRecentContact (arg1: string | number, arg2: string | number, arg3: number, arg4: number): unknown;

  isQQMsgListGuild (arg1: string | number): unknown;

  getQQMsgListChannels (): unknown;

  getQQMsgListChannel (arg1: string | number, arg2: string | number): unknown;

  setQQMsgListChannel (arg1: string | number, arg2: string | number, arg3: number): unknown;

  isQQMsgListChannel (arg1: string | number, arg2: string | number): unknown;

  getMsgNotifyMap (arg1: string | number): unknown;

  getChannelUserPermission (arg1: string | number, arg2: string | number): unknown;

  getPermissionChangeFilter (arg1: string | number, arg2: string | number): unknown;

  fetchXWordInfo (arg1: string | number): unknown;

  fetchOnlineUsers (arg1: string | number, arg2: number, arg3: number, arg4: unknown): unknown;

  userOnlineReport (arg1: unknown): unknown;

  hasJoinChannelRole (arg1: string | number): unknown;

  fetchVersionNews (): unknown;

  setMyVoiceNetworkQuality (arg1: string | number, arg2: string | number, arg3: number): unknown;

  setMyVoiceSysMicStatus (arg1: string | number, arg2: string | number, arg3: number): unknown;

  setPerformanceEnable (arg1: boolean): unknown;

  getOnlineMemberInfo (arg1: string | number): unknown;

  getRecentVisitGuildInfosListSync (arg1: number, arg2: number): unknown;

  addRecentVisitGuildsListSync (arg1: unknown): unknown;

  getRecentVisitChannelList (arg1: string | number): unknown;

  doRealNameAuth (arg1: number): unknown;

  getPollingCtx (arg1: string | number, arg2: string | number, arg3: number): unknown;

  getPollingCtxs (arg1: string | number, arg2: unknown, arg3: number): unknown;

  getLiveAudioPollingCtx (arg1: string | number, arg2: string | number): unknown;

  getActiveLiveAudioChannelNum (arg1: string | number): unknown;

  getLiveAudioPollingCtxV2 (arg1: unknown): unknown;

  getActiveLiveAudioChannelNumV2 (arg1: unknown): unknown;

  reportCurrentGuild (arg1: string | number): unknown;

  getAVChannelUserCnts (arg1: string | number): unknown;

  setMyBirthday (arg1: number, arg2: number, arg3: number): unknown;

  setMyPersonalSignature (arg1: string | number): unknown;

  setMyProfileShowTypeSwitch (arg1: string | number, arg2: number, arg3: number): unknown;

  fetchGlobalPrivacySwitch (): unknown;

  setGlobalPrivacySwitch (arg1: unknown): unknown;

  updateAuthorInfo (arg1: unknown): unknown;

  getDynamicUserInfo (arg1: unknown): unknown;

  getPostPublishPermission (arg1: unknown): unknown;

  getPersonalSignatureTemplate (): unknown;

  fetchAddGuildInfo (arg1: number, arg2: string | number): unknown;

  userHandUp (arg1: unknown): unknown;

  userShareScreen (arg1: unknown): unknown;

  queryAVState (arg1: unknown): unknown;

  checkAVState (arg1: unknown): unknown;

  reportAVState (arg1: unknown): unknown;

  userDealSpeakInvitation (arg1: unknown): unknown;

  dealHandUpRequestForAdmin (arg1: unknown, arg2: boolean): unknown;

  cancelUserHandUpForAdmin (arg1: unknown): unknown;

  inviteUserHandUpForAdmin (arg1: unknown): unknown;

  inviteUserQueueForAdmin (arg1: unknown): unknown;

  fetchHandUpMemberList (arg1: string | number, arg2: string | number): unknown;

  enterAudioLiveChannel (arg1: unknown): unknown;

  sendChannelHeartbeat (arg1: unknown): unknown;

  getChannelHeartbeat (arg1: string | number, arg2: string | number, arg3: string | number): unknown;

  setChannelHeartbeat (arg1: unknown): unknown;

  exitAudioLiveChannel (arg1: string | number, arg2: string | number, arg3: number, arg4: unknown): unknown;

  fetchAudioLiveChannelUserList (arg1: unknown): unknown;

  fetchAudioLiveChannelGroupList (arg1: unknown): unknown;

  batchGetAudioBotStatus (arg1: unknown): unknown;

  voiceSmobaGameCreateRoom (arg1: unknown, arg2: unknown): unknown;

  voiceSmobaGameEnterRoom (arg1: string | number, arg2: number, arg3: string | number, arg4: string | number): unknown;

  voiceSmobaGameQuitRoom (arg1: unknown): unknown;

  updateAudioLiveChannelTheme (arg1: unknown): unknown;

  fetchAudioLiveChannelBlockUserState (arg1: string | number, arg2: string | number): unknown;

  fetchRecommendEssenceInfo (arg1: string | number, arg2: number): unknown;

  queryGuildEssence (arg1: unknown, arg2: unknown): unknown;

  updateGuildEssence (arg1: unknown, arg2: unknown): unknown;

  deleteGuildEssence (arg1: unknown, arg2: unknown): unknown;

  queryGuildVisitor (arg1: unknown, arg2: unknown): unknown;

  updateGuildVisitor (arg1: unknown, arg2: unknown): unknown;

  getSelfLiveChannelBanStatus (arg1: string | number, arg2: string | number): unknown;

  isGuildMember (arg1: string | number): unknown;

  startPollingForDiscoverState (): unknown;

  stopPollingForDiscoverState (arg1: boolean): unknown;

  fetchGuildActiveValue (arg1: string | number): unknown;

  createLinkChannelWithId (arg1: string | number, arg2: unknown, arg3: string | number, arg4: unknown, arg5: unknown): unknown;

  getHotSearchWords (arg1: unknown, arg2: number): unknown;

  checkIsStrangerNewMember (): unknown;

  setEnteredChannelState (arg1: string | number, arg2: string | number, arg3: boolean): unknown;

  getAlreadyEnteredChannel (): unknown;

  setAVChannelSpeakMode (arg1: string | number, arg2: string | number, arg3: string | number, arg4: unknown): unknown;

  setAVChannelSpeakOrder (arg1: string | number, arg2: string | number, arg3: unknown): unknown;

  setAVChannelInviteSpeakSwitch (arg1: string | number, arg2: string | number, arg3: unknown): unknown;

  addSpeakOrderByUser (arg1: unknown): unknown;

  removeSpeakOrderByUser (arg1: unknown): unknown;

  topSpeakOrderByAdmin (arg1: unknown): unknown;

  cancelSpeakOrderByAdmin (arg1: unknown): unknown;

  setListenTogetherPlayOpt (arg1: string | number, arg2: string | number, arg3: number): unknown;

  setListenTogetherPlayVolumeByAdmin (arg1: string | number, arg2: string | number, arg3: number): unknown;

  getCurrPlaySong (arg1: string | number, arg2: string | number): unknown;

  setChannelUserNumLimit (arg1: string | number, arg2: string | number, arg3: number, arg4: boolean, arg5: number): unknown;

  exposeRecommends (arg1: unknown): unknown;

  batchGetItemDetail (arg1: unknown): unknown;

  fetchGuildBottomTabExp (arg1: unknown): unknown;

  getRecommendTagList (arg1: unknown): unknown;

  fetchRetentionGuildList (arg1: number, arg2: number, arg3: unknown, arg4: string | number): unknown;

  fetchBatchBotGetCommand (arg1: unknown): unknown;

  setFeedCommentsNotifySwitch (arg1: number): unknown;

  fetchFeedCommentsNotifySwitch (): unknown;

  setUserTypeWithUserConfigure (arg1: boolean): unknown;

  getGuildLableInfo (arg1: unknown): unknown;

  addGuildsForGrowth (arg1: string | number, arg2: unknown): unknown;

  getSelectChannelIDs (arg1: unknown): unknown;

  getLabelGuilds (arg1: unknown): unknown;

  getChannelActivity (arg1: unknown): unknown;

  closeChannelActivitySwitch (arg1: string | number): unknown;

  openAVLobbyApp (arg1: unknown): unknown;

  closeAVLobbyApp (arg1: string | number, arg2: string | number, arg3: string | number): unknown;

  convertGuildAndThirdIds (arg1: unknown): unknown;

  checkLobbyAppAuthStatus (arg1: string | number, arg2: string | number, arg3: string | number): unknown;

  getOpenShareInfo (arg1: unknown): unknown;

  switchAVLobbyApp (arg1: unknown): unknown;

  sendOperationSaveMsg (arg1: unknown, arg2: unknown): unknown;

  checkAndEncryptText (arg1: unknown, arg2: unknown): unknown;

  clearGuildRelatedData (arg1: unknown): unknown;

  requestPubAccountMsgCount (): unknown;

  checkPreventAddiction (arg1: unknown): unknown;

  reportPreventAddictionInstructions (arg1: unknown): unknown;

  fetchAppInfos (arg1: string | number): unknown;

  getAppInfos (): unknown;

  refreshAppChannelPreInfos (arg1: string | number, arg2: boolean): unknown;

  getAppChannelPreInfo (arg1: string | number, arg2: string | number): unknown;

  getAppChannelPreInfos (arg1: string | number): unknown;

  getSimpleProfile (arg1: string | number, arg2: string | number, arg3: number): unknown;

  getSimpleProfileAsync (arg1: unknown): unknown;

  getGuildUserNickname (arg1: string | number): unknown;

  getGuildUserNicknames (arg1: unknown): unknown;

  getGuildUserMemberName (arg1: string | number, arg2: string | number): unknown;

  getGuildUserMemberNames (arg1: string | number, arg2: unknown): unknown;

  getGuildUserDisplayName (arg1: string | number, arg2: string | number): unknown;

  getGuildUserDisplayNames (arg1: string | number, arg2: unknown): unknown;

  getGuildUserAvatarUrl (arg1: string | number, arg2: string | number, arg3: number): unknown;

  getGuildUserAvatarUrls (arg1: string | number, arg2: unknown, arg3: number): unknown;

  getGuildUserGuildAvatarUrl (arg1: string | number, arg2: string | number, arg3: number): unknown;

  getGuildUserAvatarPendantUrl (arg1: string | number): unknown;

  getGuildUserAvatarPendantUrls (arg1: unknown): unknown;

  getGuildUserClientIdentity (arg1: string | number, arg2: string | number): unknown;

  getGuildUserClientIdentities (arg1: string | number, arg2: unknown): unknown;

  getGuildUserTopRoleId (arg1: string | number, arg2: string | number): unknown;

  getGuildUserLevelRoleId (arg1: string | number, arg2: string | number): unknown;

  getGuildUserMedal (arg1: string | number): unknown;

  getGuildUserMedals (arg1: unknown): unknown;

  getGuildUserChannelCategoryAdminList (arg1: string | number, arg2: string | number): unknown;

  getGuildUserChannelCategoryAdminLists (arg1: string | number, arg2: unknown): unknown;

  getPopupInfo (arg1: string | number, arg2: number): unknown;

  upgradeGroupFeed (arg1: unknown, arg2: number): unknown;

  getRecommendGuildInfoFromCacheAsync (): unknown;

  reportJoinRecommendGuild (arg1: unknown): unknown;

  fetchChannelVisibleRoleListWithoutLevelRole (arg1: string | number, arg2: string | number): unknown;

  reportFeedback (arg1: unknown): unknown;

  fetchProfileAddFriendField (arg1: string | number, arg2: string | number): unknown;

  fetchUserJoinedGuildListV2 (arg1: unknown): unknown;

  getGuildBindingInfo (arg1: string | number): unknown;

  getGuidePageInfo (arg1: string | number, arg2: string | number): unknown;

  getGuildNum (arg1: string | number): unknown;

  getRecommendQuickJoin (arg1: unknown): unknown;

  getCategoryPageGuilds (arg1: unknown): unknown;

  doPreferForFeed (arg1: unknown): unknown;

  getRecommendTabGuildMorePageItems (arg1: unknown, arg2: boolean): unknown;

  fetchSubscribeUserGuide (): unknown;

  checkUserFreeGiftInfo (arg1: unknown): unknown;

  fetchActiveChannels (arg1: string | number): unknown;

  getShareButtonFromCache (arg1: string | number, arg2: string | number, arg3: boolean): unknown;

  fetchShareButtonReq (arg1: unknown, arg2: boolean): unknown;

  fetchShareUrlReq (arg1: string | number, arg2: string | number, arg3: string | number, arg4: string | number, arg5: unknown, arg6: unknown): unknown;

  getBanners (arg1: unknown): unknown;

  riskMemberList (arg1: unknown): unknown;

  removeRiskMembers (arg1: unknown): unknown;

  getRiskMemberRedPoint (arg1: unknown): unknown;

  getNavigation (arg1: unknown): unknown;

  getGuildInfoFromCache (arg1: string | number): unknown;

  getGuildListFromCache (): unknown;

  getGroupGuildListFromCache (): unknown;

  getEffectGuildIdsFromCache (): unknown;

  getSortedGuildIdsFromCache (): unknown;

  getSortedGuildsFromCache (): unknown;

  getToppedGuildIdsFromCache (): unknown;

  getChannelInfo (arg1: string | number): unknown;

  getGuildChannelInfos (arg1: string | number): unknown;

  getCategoryChannelIdList (arg1: string | number): unknown;

  getCategoryChannelIdListExcludeCategoryType (arg1: string | number, arg2: unknown): unknown;

  getCategoryChannelInfoList (arg1: string | number): unknown;

  getCategoryChannelIdListByCategoryType (arg1: string | number, arg2: unknown): unknown;

  getCategoryChannelInfoListByCategoryType (arg1: string | number, arg2: unknown): unknown;

  getSpecificTypeChannelList (arg1: string | number, arg2: number): unknown;

  getMiniCategoryInfoFromCache (arg1: string | number, arg2: string | number): unknown;

  getChannelIdsWithGuildIdsFromCache (arg1: unknown): unknown;

  saveGuidNavigation (arg1: unknown): unknown;

  getPreviewNavigation (arg1: unknown): unknown;

  getNavigationStatus (arg1: unknown): unknown;

  getGuildMainFrameHeaderInfo (arg1: string | number): unknown;

  getCategoryChannelInfoListV2 (arg1: unknown): unknown;

  deleteFeed (arg1: unknown): unknown;

  superAdminUnListFeed (arg1: unknown): unknown;

  superAdminBanUser (arg1: unknown): unknown;

  getCategoryChannelInfoListByFilter (arg1: unknown): unknown;

  fetchMVPFeedsFromServer (arg1: unknown): unknown;

  decodeMVPFeedsRspPb (arg1: unknown): unknown;

  /**
   * wrapper.node 中注册为 static (挂在构造函数上, 不在实例原型上)
   */
  fastDecodeMVPFeedsRspPb (arg1: unknown): unknown;

  fetchChannelInfoWithUnreadStatus (arg1: string | number, arg2: boolean): unknown;

  getGCGameByGuildID (arg1: unknown): unknown;

  getGuildBindableGroups (): unknown;

  getGuildBoundGroupsFirstPage (arg1: string | number, arg2: number): unknown;

  fetchGuildBoundGroupsWithGroupCodes (arg1: string | number, arg2: unknown): unknown;

  getBindingGroupInfos (arg1: unknown): unknown;

  setGuildBoundGroups (arg1: unknown): unknown;

  transThirdPlatformURL (arg1: unknown): unknown;

  transThirdVideoURL (arg1: unknown): unknown;

  setSearchSwitch (arg1: unknown): unknown;

  fetchGuildInfoAndMemberList (arg1: unknown): unknown;

  loadPartRoleMemberList (arg1: string | number): unknown;

  getGuildsInContact (): unknown;

  batchGetGuildLabelInfo (arg1: unknown): unknown;

  fetchQQNickAndAvatar (): unknown;

  sendArkMessage (arg1: unknown): unknown;

  forwardArkMessage (arg1: unknown): unknown;

  getFriendsRecommend (arg1: unknown): unknown;

  sendAudioOrLiveNotice (arg1: unknown): unknown;

  getGuildCheckinInfo (arg1: unknown): unknown;

  doGuildCheckin (arg1: unknown): unknown;

  fetchGuildTaskCards (arg1: unknown): unknown;

  exposeGuildTaskCard (arg1: unknown): unknown;

  removeGuildTaskCard (arg1: unknown): unknown;

  updateGuildTaskCardProgress (arg1: unknown): unknown;

  joinChannelByGuildTask (arg1: unknown): unknown;

  getRecommendTabContent (arg1: unknown): unknown;

  getHotEventListContent (arg1: unknown, arg2: boolean, arg3: string | number): unknown;

  getHotEventContent (arg1: unknown, arg2: boolean): unknown;

  /**
   * wrapper.node 中注册为 static (挂在构造函数上, 不在实例原型上)
   */
  decodeGProGetRecommendTabContentRsp (arg1: unknown): unknown;

  getMyTabContent (arg1: unknown): unknown;

  /**
   * wrapper.node 中注册为 static (挂在构造函数上, 不在实例原型上)
   */
  decodeGProGetMyTabContentRsp (arg1: unknown): unknown;

  getCategoryTabContent (arg1: unknown): unknown;

  /**
   * wrapper.node 中注册为 static (挂在构造函数上, 不在实例原型上)
   */
  decodeGProGetCategoryTabContentRsp (arg1: unknown): unknown;

  getConfigTabContent (arg1: unknown): unknown;

  /**
   * wrapper.node 中注册为 static (挂在构造函数上, 不在实例原型上)
   */
  decodeGProGetConfigTabContentRsp (arg1: unknown): unknown;

  /**
   * wrapper.node 中注册为 static (挂在构造函数上, 不在实例原型上)
   */
  encodeGProNavigationTabs (arg1: unknown): unknown;

  /**
   * wrapper.node 中注册为 static (挂在构造函数上, 不在实例原型上)
   */
  decodeGProNavigationTabs (arg1: unknown): unknown;

  /**
   * wrapper.node 中注册为 static (挂在构造函数上, 不在实例原型上)
   */
  encodeGProGuilds (arg1: unknown): unknown;

  /**
   * wrapper.node 中注册为 static (挂在构造函数上, 不在实例原型上)
   */
  decodeGProGuilds (arg1: unknown): unknown;

  /**
   * wrapper.node 中注册为 static (挂在构造函数上, 不在实例原型上)
   */
  decodeGProGetCategoryPageGuildsRsp (arg1: unknown): unknown;

  getHotLive (arg1: unknown): unknown;

  setProfileSwitch (arg1: number, arg2: boolean): unknown;

  getProfileSwitch (): unknown;

  setProfileRedPointSwitch (arg1: number): unknown;

  getGuildHomeSections (arg1: string | number): unknown;

  getGuildHomeCategories (arg1: unknown): unknown;

  saveCustomApplication (arg1: unknown): unknown;

  /**
   * wrapper.node 中注册为 static (挂在构造函数上, 不在实例原型上)
   */
  decodeGProGuildAdvFeedPos (arg1: unknown): unknown;

  /**
   * wrapper.node 中注册为 static (挂在构造函数上, 不在实例原型上)
   */
  decodeGProSysPromptDigest (arg1: unknown): unknown;

  transferGuildOwner (arg1: unknown): unknown;

  reportShareAtta (arg1: unknown): unknown;

  /**
   * wrapper.node 中注册为 static (挂在构造函数上, 不在实例原型上)
   */
  encodeShareAttaData (arg1: unknown): unknown;

  setGuildGlobalPermission (arg1: unknown): unknown;

  getAISearchSessionList (arg1: unknown, arg2: boolean): unknown;

  deleteAISearchSession (arg1: unknown): unknown;

  batchDeleteAISearchSession (arg1: unknown): unknown;

  getAISearchShareURL (arg1: unknown): unknown;

  getAllGuildSearchAIInfo (arg1: unknown): unknown;

  getAISearchSessionMsgList (arg1: unknown, arg2: boolean): unknown;

  getAISearchRecommendWords (arg1: unknown): unknown;

  reportAISearchRecommendWords (arg1: unknown): unknown;

  interruptAISearchSession (arg1: unknown): unknown;

  setAISearchMsgFeedbackStatus (arg1: unknown): unknown;

  getGuildVerifyShareInfo (arg1: unknown): unknown;

  convertToGuildInviteInfo (arg1: unknown): unknown;

  getGuildVisitorVisiblePermission (arg1: number): unknown;

  getGuildEssenceTabStatus (arg1: string | number): unknown;

  fetchChannelAuthInfo (arg1: unknown): unknown;

  setChannelAuthInfo (arg1: unknown): unknown;

  queryChannelOnlineMemberList (arg1: unknown): unknown;

  reportInteractiveLikesInGroup (arg1: unknown): unknown;

  setGuildGroupMemberList (arg1: unknown): unknown;

  applyToVisitGuildGroup (arg1: unknown): unknown;

  fetchMainFrameLiveCard (arg1: unknown): unknown;

  getGuildGroups (arg1: string | number, arg2: number): unknown;

  getGuildGroupIds (arg1: string | number, arg2: number): unknown;

  enterGuildGroupAIO (arg1: string | number, arg2: string | number): unknown;

  decodeGuildGroupInfo (arg1: unknown): unknown;

  modifyChannelInfo (arg1: unknown): unknown;

  setMyGuildCommonSwitch (arg1: unknown): unknown;

  getGuildFloatingLayer (arg1: unknown): unknown;

  exposeGuildFloatingLayer (arg1: unknown): unknown;

  startLiveBroadcast (arg1: unknown): unknown;

  terminateLiveBroadcast (arg1: unknown): unknown;

  loginLiveSvr (arg1: unknown): unknown;

  fetchLivePushRtmpURL (arg1: unknown): unknown;

  queryLiveBroadcastRecord (): unknown;

  clearLiveBroadcastRecord (arg1: string | number): unknown;

  prepareLiveBroadcast (arg1: unknown): unknown;

  queryPauseLiveBroadcast (arg1: unknown): unknown;

  fetchLiveBroadcastStatistics (arg1: unknown): unknown;

  getGuildFeedExperiment (arg1: unknown): unknown;

  setGuildFeedExperiment (arg1: unknown): unknown;

  getGuildModeSwitchLimit (arg1: string | number): unknown;

  getGuildUserBannedStatus (arg1: unknown): unknown;

  fetchActiveChannelByChannelType (arg1: unknown): unknown;

  enterLiveChannel (arg1: unknown): unknown;

  exitLiveChannel (arg1: unknown): unknown;

  setChannelHeartBeatScene (arg1: unknown): unknown;

  getDynamicGuildInfo (arg1: unknown): unknown;

  agentClickButton (arg1: unknown): unknown;

  getGuildUserRank (arg1: unknown): unknown;

  getGuildLastRank (arg1: unknown): unknown;

  setGuildNewCommonSwitch (arg1: unknown): unknown;

  getFbOpInfoByGuildID (arg1: unknown, arg2: boolean): unknown;

  getCacheUserBanInfo (arg1: unknown): unknown;

  getRealTimeUserBanInfo (arg1: unknown): unknown;

  /**
   * wrapper.node 中注册为 static (挂在构造函数上, 不在实例原型上)
   */
  getAISearchAIGuildInfoWithJsonStr (arg1: string | number): unknown;

  loadGuildSearchSearchHistory (): unknown;

  upsertGuildSearchSearchHistory (arg1: unknown): unknown;

  removeGuildSearchSearchHistory (arg1: unknown): unknown;

  clearGuildSearchSearchHistory (): unknown;

  batchAddGuildSearchSearchHistory (arg1: unknown): unknown;

  followGuildAuthor (arg1: unknown): unknown;

  unFollowGuildAuthor (arg1: unknown): unknown;

  fetchMyFollowAuthorList (arg1: unknown): unknown;

  fetchMyFansList (arg1: unknown): unknown;

  fetchNoGuildShareURL (arg1: unknown): unknown;

  fetchNoGuildShareInfo (arg1: unknown): unknown;

  getManageAgentInfo (arg1: unknown): unknown;

  getFootprintList (arg1: unknown): unknown;

  getContributionList (arg1: unknown): unknown;

  getMemoryList (arg1: unknown): unknown;

  getAgentAppearance (arg1: unknown): unknown;

  triggerMessage (arg1: unknown): unknown;
}
