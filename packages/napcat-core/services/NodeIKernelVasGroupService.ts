export interface NodeIKernelVasGroupService {
  Init (): unknown;

  Destroy (): unknown;

  addListener (arg1: unknown): unknown;

  removeListener (arg1: string | number): unknown;

  getUserQuotas (arg1: boolean): unknown;

  refreshUserQuotas (): unknown;

  upgradeGroupV2 (arg1: string | number, arg2: number): unknown;
}
