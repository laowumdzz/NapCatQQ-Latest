import { MessageElement, Peer } from '@/napcat-core/types';

/**
 * @deprecated
 */
export interface NodeIKernelTestPerformanceService {

  insertMsg(MsgParam: {
    peer: Peer
    msgTime: string
    msgId: string
    msgSeq: string
    batchNums: number
    timesPerBatch: number
    numPerTime: number
  }, msg: Array<MessageElement>): Promise<unknown>;

}
