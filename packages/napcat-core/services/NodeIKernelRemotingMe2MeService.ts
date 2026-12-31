export interface NodeIKernelRemotingMe2MeService {
  addKernelRemotingMe2MeListener (arg1: unknown): unknown;

  removeKernelRemotingMe2MeListener (arg1: unknown): unknown;

  addFrameDataListener (arg1: unknown): unknown;

  removeFrameDataListener (arg1: unknown): unknown;

  addAudioDataListener (arg1: unknown): unknown;

  removeAudioDataListener (arg1: unknown): unknown;

  startClientSession (arg1: unknown): unknown;

  stopSession (): unknown;

  sendKeyEvent (arg1: number, arg2: boolean): unknown;

  sendMouseMove (arg1: number, arg2: number): unknown;

  sendMouseButton (arg1: number, arg2: boolean): unknown;

  sendMouseWheel (arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): unknown;

  sendTextEvent (arg1: string | number): unknown;

  sendTouchEvent (arg1: number, arg2: unknown): unknown;

  setPreferredVideoCodec (arg1: number): unknown;

  setTargetFramerate (arg1: number): unknown;

  setTargetBitrate (arg1: number, arg2: number): unknown;

  selectDisplay (arg1: string | number): unknown;

  showDesktop (): unknown;

  showAllWindows (): unknown;

  setLockOnDisconnect (arg1: boolean): unknown;

  setPrivacyPeekMode (arg1: boolean): unknown;

  setCurtainMode (arg1: boolean): unknown;

  getLockOnDisconnect (): unknown;

  getPrivacyPeekMode (): unknown;

  getCurtainMode (): unknown;

  startRelayBenchmark (arg1: unknown): unknown;

  stopRelayBenchmark (): unknown;
}
