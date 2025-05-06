import { requestClient } from '#/api/request';

export namespace PermissionApi {
  export interface PermissionItem {
    id: number;
    name: string;
    code: string;
    type: 'menu' | 'button' | 'api';
    description?: string;
  }

  export interface PermissionListParams {
    page?: number;
    pageSize?: number;
    name?: string;
    code?: string;
    type?: 'menu' | 'button' | 'api';
  }

  export interface PermissionListResult {
    list: PermissionItem[];
    total: number;
    page: number;
    pageSize: number;
  }
}

/**
 * 获取权限列表
 */
export async function getPermissionsApi(params?: PermissionApi.PermissionListParams) {
  const response = await requestClient.get<PermissionApi.PermissionListResult>('/api/permissions', { params });
  console.log('获取权限列表返回数据:', response);
  return response;
} 
