import type { Recordable, UserInfo } from '@vben/types';

import { ref } from 'vue';
import { useRouter } from 'vue-router';

import { LOGIN_PATH } from '@vben/constants';
import { preferences } from '@vben/preferences';
import { resetAllStores, useAccessStore, useUserStore } from '@vben/stores';

import { ElNotification } from 'element-plus';
import { defineStore } from 'pinia';

import { getCurrentUserApi, getUserMenusApi, loginApi, logoutApi } from '#/api';
import { $t } from '#/locales';

export const useAuthStore = defineStore('auth', () => {
  const accessStore = useAccessStore();
  const userStore = useUserStore();
  const router = useRouter();

  const loginLoading = ref(false);

  /**
   * 异步处理登录操作
   * Asynchronously handle the login process
   * @param params 登录表单数据
   */
  async function authLogin(
    params: Recordable<any>,
    onSuccess?: () => Promise<void> | void,
  ) {
    // 异步处理用户登录操作并获取 token
    let userInfo: null | UserInfo = null;
    try {
      loginLoading.value = true;
      const result = await loginApi(params);
      
      console.log('登录接口返回数据:', result);
      
      // 根据控制台输出的实际数据结构进行处理
      // 后端返回：直接包含 success、message、data 的对象
      // 其中 data 包含 token 和 user
      const loginData = result.data || {};
      
      console.log('处理后的登录数据:', loginData);

      // 如果成功获取到 token
      if (loginData && loginData.token) {
        // 将 token 存储到 accessStore 中
        accessStore.setAccessToken(loginData.token);

        // 保存用户基本信息
        if (loginData.user) {
          userInfo = transformUserInfo(loginData.user, loginData.token);
          userStore.setUserInfo(userInfo);
          
          // 如果用户数据中已经包含权限信息，立即设置
          if (loginData.user.permissions && loginData.user.permissions.length > 0) {
            accessStore.setAccessCodes(loginData.user.permissions);
          } else {
            // 否则尝试获取用户菜单和权限
            try {
              const menuResult = await getUserMenusApi();
              console.log('获取用户菜单和权限返回数据:', menuResult);
              
              // 处理可能的嵌套数据结构
              if (menuResult && menuResult.data) {
                // 尝试提取权限数据，可能在不同层级
                let permissions: string[] | null = null;
                
                const menuData = menuResult.data;
                
                // 尝试多种可能的数据结构路径
                if (menuData.permissions && Array.isArray(menuData.permissions)) {
                  // 标准结构：data.permissions
                  permissions = menuData.permissions;
                } else if (menuData.data && menuData.data.permissions && Array.isArray(menuData.data.permissions)) {
                  // 嵌套结构：data.data.permissions
                  permissions = menuData.data.permissions;
                } else {
                  // 尝试解析原始响应数据
                  const rawData = menuResult as any;
                  if (rawData.data && rawData.data.data && rawData.data.data.permissions) {
                    permissions = rawData.data.data.permissions;
                  }
                }
                
                if (permissions && permissions.length > 0) {
                  console.log('获取到的权限数据:', permissions);
                  accessStore.setAccessCodes(permissions);
                } else {
                  console.warn('未能获取到有效的权限数据');
                }
              }
            } catch (e) {
              console.error('获取用户菜单和权限失败', e);
            }
          }
        }

        if (accessStore.loginExpired) {
          accessStore.setLoginExpired(false);
        } else {
          onSuccess
            ? await onSuccess?.()
            : await router.push(
                userInfo?.homePath || preferences.app.defaultHomePath,
              );
        }

        if (userInfo?.realName) {
          ElNotification({
            message: `${$t('authentication.loginSuccessDesc')}:${userInfo?.realName}`,
            title: $t('authentication.loginSuccess'),
            type: 'success',
          });
        }
      } else {
        // 登录失败，显示错误信息
        console.error('登录失败，数据结构：', { result, loginData });
        ElNotification({
          message: result.message || '登录失败',
          title: '登录失败',
          type: 'error',
        });
      }
    } catch (error: any) {
      // 处理登录异常
      console.error('登录异常:', error);
      ElNotification({
        message: error?.message || '登录过程中发生错误',
        title: '登录错误',
        type: 'error',
      });
    } finally {
      loginLoading.value = false;
    }

    return {
      userInfo,
    };
  }

  async function logout(redirect: boolean = true) {
    try {
      await logoutApi();
    } catch {
      // 不做任何处理
    }
    resetAllStores();
    accessStore.setLoginExpired(false);

    // 回登录页带上当前路由地址
    await router.replace({
      path: LOGIN_PATH,
      query: redirect
        ? {
            redirect: encodeURIComponent(router.currentRoute.value.fullPath),
          }
        : {},
    });
  }

  async function fetchUserInfo() {
    let userInfo: null | UserInfo = null;
    try {
      const result = await getCurrentUserApi();
      console.log('获取用户信息返回数据:', result);
      
      // 简化数据结构处理，根据实际返回格式提取用户数据
      if (result && result.data) {
        const userData = result.data;
        userInfo = transformUserInfo(userData, accessStore.accessToken || '');
        userStore.setUserInfo(userInfo);
      }
    } catch (error) {
      console.error('获取用户信息失败', error);
    }
    return userInfo;
  }

  /**
   * 转换用户信息以适配系统格式
   */
  function transformUserInfo(user: any, token: string): UserInfo {
    // 处理roles数据，根据后端返回的格式进行调整
    let roles = [];
    if (Array.isArray(user.roles)) {
      if (typeof user.roles[0] === 'string') {
        // 如果是字符串数组，直接使用
        roles = user.roles.map((role: string) => ({
          roleName: role,
          roleCode: role,
          value: role,
        }));
      } else if (typeof user.roles[0] === 'object') {
        // 如果是对象数组，提取需要的字段
        roles = user.roles.map((role: any) => ({
          roleName: role.name || role.roleName,
          roleCode: role.code || role.roleCode,
          value: role.id || role.value,
        }));
      }
    }

    return {
      userId: user.id,
      username: user.username,
      realName: user.name,
      avatar: user.avatar,
      desc: '',
      homePath: '',
      token: token,
      roles,
    };
  }

  function $reset() {
    loginLoading.value = false;
  }

  return {
    $reset,
    authLogin,
    fetchUserInfo,
    loginLoading,
    logout,
  };
});
