import { requestClient } from '#/api/request';

export namespace LogApi {
  export interface LogItem {
    id: number;
    userId: number;
    username: string;
    module: string;
    action: string;
    ip: string;
    method: string;
    url: string;
    status: number;
    requestData?: string;
    responseData?: string;
    time: number;
    createdAt: string;
  }

  export interface LogListParams {
    page?: number;
    pageSize?: number;
    username?: string;
    module?: string;
    action?: string;
    status?: number;
    startTime?: string;
    endTime?: string;
  }

  export interface LogListResult {
    list: LogItem[];
    total: number;
    page: number;
    pageSize: number;
  }
}

/**
 * 获取操作日志列表
 */
export async function getLogsApi(params?: LogApi.LogListParams) {
  return requestClient.get<LogApi.LogListResult>('/api/logs', { params });
} 
