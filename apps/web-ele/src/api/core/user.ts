import type { UserInfo } from '@vben/types';

import { requestClient } from '#/api/request';

export namespace UserApi {
  export interface UserListParams {
    page?: number;
    pageSize?: number;
    username?: string;
    name?: string;
    email?: string;
    status?: boolean;
  }

  export interface UserCreateParams {
    username: string;
    password: string;
    name: string;
    email?: string;
    phone?: string;
    avatar?: string;
    status?: boolean;
    roles?: number[];
  }

  export interface UserUpdateParams {
    name?: string;
    email?: string;
    phone?: string;
    avatar?: string;
    status?: boolean;
    roles?: number[];
  }

  export interface ResetPasswordParams {
    password: string;
  }

  export interface UpdateRolesParams {
    roleIds: number[];
  }
}

/**
 * 获取用户信息
 */
export async function getUserInfoApi() {
  return requestClient.get<UserInfo>('/api/user/current');
}

/**
 * 获取用户列表
 */
export async function getUserListApi(params: UserApi.UserListParams) {
  return requestClient.get('/api/users', { params });
}

/**
 * 获取用户详情
 */
export async function getUserDetailApi(id: number) {
  return requestClient.get(`/api/users/${id}`);
}

/**
 * 创建用户
 */
export async function createUserApi(data: UserApi.UserCreateParams) {
  return requestClient.post('/api/users', data);
}

/**
 * 更新用户
 */
export async function updateUserApi(id: number, data: UserApi.UserUpdateParams) {
  return requestClient.put(`/api/users/${id}`, data);
}

/**
 * 删除用户
 */
export async function deleteUserApi(id: number) {
  return requestClient.delete(`/api/users/${id}`);
}

/**
 * 重置用户密码
 */
export async function resetPasswordApi(id: number, data: UserApi.ResetPasswordParams) {
  return requestClient.post(`/api/users/${id}/reset-password`, data);
}

/**
 * 更新用户角色
 */
export async function updateUserRolesApi(id: number, data: UserApi.UpdateRolesParams) {
  return requestClient.post(`/api/users/${id}/roles`, data);
}
