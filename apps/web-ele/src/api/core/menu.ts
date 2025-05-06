import type { RouteRecordStringComponent } from '@vben/types';

import { requestClient } from '#/api/request';

export namespace MenuApi {
  export interface MenuItem {
    id: number;
    name: string;
    path: string;
    component?: string;
    redirect?: string;
    icon?: string;
    sort?: number;
    status: boolean;
    parentId?: number;
    children?: MenuItem[];
    permissionId?: number;
    permission?: string;
    type: 'menu' | 'button';
    orderNum?: number;
    hidden?: boolean;
  }

  export interface MenuParams {
    name?: string;
    status?: string;
    type?: 'tree' | 'list';
  }

  export interface CreateMenuParams {
    name: string;
    path: string;
    component?: string;
    redirect?: string;
    permissionId?: number;
    type: 'menu' | 'button';
    icon?: string;
    orderNum?: number;
    hidden?: boolean;
    status?: boolean;
    parentId?: number;
  }

  export interface UpdateMenuParams extends Partial<CreateMenuParams> {}

  export interface BatchDeleteParams {
    ids: number[];
  }

  export interface UserMenuData {
    menus: MenuItem[];
    permissions: string[];
    data?: {
      menus: MenuItem[];
      permissions: string[];
    };
  }

  export interface UserMenuResult {
    code: number;
    data: UserMenuData;
    message: string;
  }
}

/**
 * 获取菜单列表
 */
export async function getMenusApi(params?: MenuApi.MenuParams) {
  const response = await requestClient.get<any>('/api/menus', { params });
  console.log('获取菜单列表返回数据:', response);
  if (response && response.data) {
    return response.data;
  }
  return [];
}

/**
 * 创建菜单
 */
export async function createMenuApi(data: MenuApi.CreateMenuParams) {
  const response = await requestClient.post<any>('/api/menus', data);
  console.log('创建菜单返回数据:', response);
  if (response && response.data) {
    return response.data;
  }
  return null;
}

/**
 * 更新菜单
 */
export async function updateMenuApi(id: number, data: MenuApi.UpdateMenuParams) {
  const response = await requestClient.put<any>(`/api/menus/${id}`, data);
  console.log('更新菜单返回数据:', response);
  if (response && response.data) {
    return response.data;
  }
  return null;
}

/**
 * 删除菜单
 */
export async function deleteMenuApi(id: number) {
  const response = await requestClient.delete(`/api/menus/${id}`);
  console.log('删除菜单返回数据:', response);
  return response;
}

/**
 * 批量删除菜单
 */
export async function batchDeleteMenuApi(data: MenuApi.BatchDeleteParams) {
  const response = await requestClient.post('/api/menus/batch-delete', data);
  console.log('批量删除菜单返回数据:', response);
  return response;
}

/**
 * 获取当前用户菜单
 */
export async function getUserMenusApi() {
  const response = await requestClient.get<MenuApi.UserMenuResult>('/api/user/menus');
  console.log('获取用户菜单返回数据:', response);
  return response;
}
