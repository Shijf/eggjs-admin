import { baseRequestClient, requestClient } from '#/api/request';

export namespace AuthApi {
  /** 登录接口参数 */
  export interface LoginParams {
    password?: string;
    username?: string;
  }

  /** 登录接口返回值 */
  export interface LoginResult {
    token: string;
    user: {
      id: number;
      username: string;
      name: string;
      email: string;
      avatar: string;
      roles: string[];
      permissions?: string[];
    }
  }

  export interface RefreshTokenResult {
    token: string;
  }
}

/**
 * 登录
 * 注意：此处需要处理嵌套数据结构
 * 后端返回：{ code: 0, data: { success: true, message: "登录成功", data: { token, user } }, message: "success" }
 */
export async function loginApi(data: AuthApi.LoginParams) {
  const response = await requestClient.post<any>('/api/login', data);
  
  // 直接返回整个响应对象，让业务代码处理嵌套结构
  return response;
}

/**
 * 刷新accessToken
 */
export async function refreshTokenApi() {
  const response = await baseRequestClient.post<any>('/api/auth/refresh');
  // 从嵌套数据中获取token
  if (response && response.data && response.data.data && response.data.data.data) {
    return { token: response.data.data.data.token };
  }
  return { token: '' };
}

/**
 * 退出登录
 */
export async function logoutApi() {
  return baseRequestClient.post('/api/logout');
}

/**
 * 获取当前用户信息和权限
 */
export async function getCurrentUserApi() {
  const response = await requestClient.get<any>('/api/user/current');
  // 直接返回整个响应对象，让业务代码处理嵌套结构
  return response;
}
