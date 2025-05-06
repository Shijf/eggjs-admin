import { requestClient } from '#/api/request';

export namespace DashboardApi {
  export interface OverviewData {
    userCount: number;
    activeUserCount: number;
    todayLoginCount: number;
    roleCount: number;
    apiCount: number;
    todayApiCount: number;
    systemUptime: number;
    cpuUsage: number;
    memoryUsage: number;
  }
}

/**
 * 获取系统概览数据
 */
export async function getOverviewApi() {
  return requestClient.get<DashboardApi.OverviewData>('/api/dashboard/overview');
} 
