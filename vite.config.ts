import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base 用相对路径：构建产物可以放在任意子目录下（GitHub Pages 是 /<仓库名>/），
// 也可以直接双击 dist/index.html 打开。
export default defineConfig({
  base: './',
  plugins: [react()]
});
