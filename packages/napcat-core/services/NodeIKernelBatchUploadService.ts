export interface NodeIKernelBatchUploadService {
  createBatchUploadConfig (): unknown;

  getBatchUploadManager (arg1: unknown, arg2: unknown): unknown;

  getBatchUploadManagerId (arg1: unknown, arg2: unknown): unknown;

  updateTaskInfo (arg1: number, arg2: unknown): unknown;

  updateTaskReadyStatus (arg1: number, arg2: string | number, arg3: string | number, arg4: boolean): unknown;

  suspendUploadTask (arg1: number, arg2: unknown): unknown;

  resumeUploadTask (arg1: number, arg2: unknown): unknown;

  cancelUploadTask (arg1: number, arg2: unknown): unknown;

  startUploadSession (arg1: number, arg2: unknown): unknown;

  addTaskToSession (arg1: number, arg2: unknown, arg3: unknown): unknown;

  cancelUploadSession (arg1: number, arg2: unknown): unknown;

  suspendUploadSession (arg1: number, arg2: unknown): unknown;

  resumeUploadSession (arg1: number, arg2: unknown): unknown;

  getCachedSessions (arg1: number): unknown;

  deleteCachedSession (arg1: number, arg2: string | number): unknown;

  removeBatchUploadManagerDelegate (arg1: number, arg2: unknown): unknown;

  updateSessionBizInfo (arg1: number, arg2: string | number, arg3: unknown): unknown;

  updateMaxConcurrentCount (arg1: number, arg2: number): unknown;

  disableUploadThrottling (arg1: number): unknown;
}
