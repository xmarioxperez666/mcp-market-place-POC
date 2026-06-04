import { defineConfig } from 'vite';

export default defineConfig({
  // On GitHub Actions the base is the repo name; locally it stays at '/'
  base: process.env['GITHUB_ACTIONS'] ? '/mcp-market-place-POC/' : '/',
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
      },
    },
  },
});
