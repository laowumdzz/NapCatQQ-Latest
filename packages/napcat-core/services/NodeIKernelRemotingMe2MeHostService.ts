export interface NodeIKernelRemotingMe2MeHostService {
  /**
   * wrapper.node 中注册为 static (挂在构造函数上, 不在实例原型上)
   */
  isSupportRemotingHost (): unknown;

  addKernelRemotingMe2MeHostListener (arg1: unknown): unknown;

  removeKernelRemotingMe2MeHostListener (arg1: unknown): unknown;

  setDevicePermission (arg1: string | number, arg2: boolean): unknown;

  respondToMobileAuthRequest (arg1: string | number, arg2: boolean): unknown;

  savePendingMobileAuthForRelaunch (arg1: string | number, arg2: string | number, arg3: string | number, arg4: string | number): unknown;

  tryResumePendingMobileAuthAfterRelaunch (): unknown;

  clearPendingMobileAuthForRelaunch (): unknown;

  disconnect (arg1: number): unknown;

  getWindowsMe2MeHostEnvironment (): unknown;

  setWindowsMe2MeHostEnabled (arg1: boolean): unknown;

  disableWindowsMe2MeHostForCurrentUser (): unknown;

  uninstallWindowsMe2MeHost (arg1: boolean): unknown;

  notifySdkProcessGone (arg1: number, arg2: number, arg3: string | number): unknown;
}
