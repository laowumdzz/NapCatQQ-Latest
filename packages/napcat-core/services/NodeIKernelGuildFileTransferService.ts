export interface NodeIKernelGuildFileTransferService {
  addFileUploadListener (arg1: unknown): unknown;

  removeFileUploadListener (arg1: string | number): unknown;

  addFileDownloadListener (arg1: unknown): unknown;

  removeFileDownloadListener (arg1: unknown): unknown;

  startFileDownload (arg1: unknown): unknown;

  startFileDownloadWithPath (arg1: unknown): unknown;

  stopFileDownload (arg1: unknown): unknown;

  getLocalDownloadInfo (arg1: unknown): unknown;

  getLocalDownloadInfoAsyn (arg1: unknown): unknown;

  getBaseFilePath (arg1: boolean): unknown;

  createFileGroupUpload (arg1: unknown): unknown;

  removeFileGroupUpload (arg1: string | number): unknown;

  pauseFileGroupUpload (arg1: string | number): unknown;

  cancelFileGroupUpload (arg1: string | number): unknown;

  resumeFileGroupUpload (arg1: string | number): unknown;

  getFileGroupInfo (arg1: string | number): unknown;

  encodeUploadFileInfo (arg1: unknown): unknown;

  decoderUploadFileInfo (arg1: unknown): unknown;

  encodeUploadFileGroupInfo (arg1: unknown): unknown;

  decoderUploadFileGroupInfo (arg1: unknown): unknown;

  fileTransferSync (arg1: unknown): unknown;
}
