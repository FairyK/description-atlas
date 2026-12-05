import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // base 用相对路径：构建产物可以放在任意子目录下（GitHub Pages 是 /<仓库名>/），
  // 也可以直接双击 dist/index.html 打开。
  base: './',
  // 缓存放在项目内：某些 Windows 环境下系统临时目录不可写，
  // 会让 vitest 报 EPERM 并把退出码变成非零，CI 就会误判失败。
  cacheDir: 'node_modules/.vite',
  plugins: [react()]
});
