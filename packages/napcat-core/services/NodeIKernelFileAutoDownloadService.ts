export interface NodeIKernelFileAutoDownloadService {
  isFileAutoDownloadScheduled (arg1: string | number): unknown;

  hasRequestedAutoDownloadCapability (): unknown;

  getCurrentAutoDownloadCapability (): unknown;

  checkAutoDownloadCapability (arg1: number): unknown;

  checkFriendsAutoDownloadRisk (arg1: unknown, arg2: number): unknown;

  queryTabGroup (): unknown;
}
