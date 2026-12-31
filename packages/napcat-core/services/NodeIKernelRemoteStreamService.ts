export interface NodeIKernelRemoteStreamService {
  startVideoStream (arg1: string | number, arg2: unknown): unknown;

  stopVideoStream (arg1: string | number, arg2: string | number): unknown;

  addRemoteStreamListener (arg1: unknown): unknown;

  removeRemoteStreamListener (arg1: unknown): unknown;
}
