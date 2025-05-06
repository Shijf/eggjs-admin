import { requestClient } from '#/api/request';

export namespace ConfigApi {
  export interface ConfigItem {
    id: number;
    key: string;
    value: string;
    description?: string;
    type: string;
    createdAt: string;
  }
}

/**
 * 获取所有系统配置
 */
export async function getConfigsApi() {
  return requestClient.get<ConfigApi.ConfigItem[]>('/api/configs');
} 
