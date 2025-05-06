import type {
  ComponentRecordType,
  GenerateMenuAndRoutesOptions,
} from '@vben/types';

import { generateAccessible } from '@vben/access';
import { preferences } from '@vben/preferences';

import { ElMessage } from 'element-plus';

import { getMenusApi } from '#/api';
import { BasicLayout, IFrameView } from '#/layouts';
import { $t } from '#/locales';

const forbiddenComponent = () => import('#/views/_core/fallback/forbidden.vue');

async function generateAccess(options: GenerateMenuAndRoutesOptions) {
  const pageMap: ComponentRecordType = import.meta.glob('../views/**/*.vue');

  const layoutMap: ComponentRecordType = {
    BasicLayout,
    IFrameView,
  };

  return await generateAccessible(preferences.app.accessMode, {
    ...options,
    fetchMenuListAsync: async () => {
      ElMessage({
        duration: 1500,
        message: `${$t('common.loadingMenu')}...`,
      });
      
      const response = await getMenusApi();
      console.log('获取菜单数据用于生成路由:', response);
      
      // 处理后端返回的嵌套数据结构
      // 预期格式: [{ id, name, path, component, ... }]
      if (response && response.data) {
        // 处理可能的数据嵌套
        // response.data.data是菜单数组 或 response.data本身就是菜单数组
        const menuData = response.data.data || response.data;
        
        if (Array.isArray(menuData)) {
          console.log('处理后的菜单数据:', menuData);
          return menuData;
        } else if (menuData && menuData.menus && Array.isArray(menuData.menus)) {
          // 如果返回的是 { menus: [] } 这种结构
          console.log('处理后的菜单数据(menus字段):', menuData.menus);
          return menuData.menus;
        }
      }
      
      console.warn('未能获取到有效的菜单数据');
      return [];
    },
    // 可以指定没有权限跳转403页面
    forbiddenComponent,
    // 如果 route.meta.menuVisibleWithForbidden = true
    layoutMap,
    pageMap,
  });
}

export { generateAccess };
