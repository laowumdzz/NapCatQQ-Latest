export interface NodeIKernelBatchTransferService {
  addKernelBatchTransferListener (arg1: unknown): unknown;

  removeKernelBatchTransferListener (arg1: string | number): unknown;

  generateRandomJobId (): unknown;

  batchTransferUpload (arg1: unknown): unknown;

  batchTransferDownload (arg1: unknown): unknown;
}
