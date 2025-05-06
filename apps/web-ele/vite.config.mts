import { defineConfig } from '@vben/vite-config';

import ElementPlus from 'unplugin-element-plus/vite';

export default defineConfig(async () => {
  return {
    application: {},
    vite: {
      plugins: [
        ElementPlus({
          format: 'esm',
        }),
      ],
      server: {
        proxy: {
          '/api': {
            changeOrigin: true,
            // 不再移除/api前缀，因为后端API路径已经包含/api
            rewrite: (path) => path.replace(/^\/api/, ''),
            // 将请求转发到真实后端服务
            target: 'http://localhost:7001',
            ws: true,
          },
        },
      },
    },
  };
});
