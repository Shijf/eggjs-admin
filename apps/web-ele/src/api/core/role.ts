import { requestClient } from '#/api/request';

export namespace RoleApi {
  export interface RoleItem {
    id: number;
    name: string;
    code: string;
    description?: string;
    status: boolean;
    createdAt?: string;
  }

  export interface RoleListParams {
    page?: number;
    pageSize?: number;
    name?: string;
    code?: string;
  }

  export interface RoleCreateParams {
    name: string;
    code: string;
    description?: string;
    status?: boolean;
    permissionIds?: number[];
  }

  export interface RoleUpdateParams {
    name?: string;
    code?: string;
    description?: string;
    status?: boolean;
    permissionIds?: number[];
  }

  export interface RoleListResult {
    list: RoleItem[];
    total: number;
    page: number;
    pageSize: number;
  }
}

/**
 * 获取角色列表
 */
export async function getRolesApi(params?: RoleApi.RoleListParams) {
  const response = await requestClient.get<RoleApi.RoleListResult>('/api/roles', { params });
  console.log('获取角色列表返回数据:', response);
  return response;
}

/**
 * 获取角色详情
 */
export async function getRoleDetailApi(id: number) {
  const response = await requestClient.get<RoleApi.RoleItem>(`/api/roles/${id}`);
  console.log('获取角色详情返回数据:', response);
  return response;
}

/**
 * 创建角色
 */
export async function createRoleApi(data: RoleApi.RoleCreateParams) {
  const response = await requestClient.post<RoleApi.RoleItem>('/api/roles', data);
  console.log('创建角色返回数据:', response);
  return response;
}

/**
 * 更新角色
 */
export async function updateRoleApi(id: number, data: RoleApi.RoleUpdateParams) {
  const response = await requestClient.put<RoleApi.RoleItem>(`/api/roles/${id}`, data);
  console.log('更新角色返回数据:', response);
  return response;
}

/**
 * 删除角色
 */
export async function deleteRoleApi(id: number) {
  const response = await requestClient.delete(`/api/roles/${id}`);
  console.log('删除角色返回数据:', response);
  return response;
} 
