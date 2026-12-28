import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: process.env.PAGES_BUILD === 'true' ? './' : '/',
  plugins: [react()],
  // HW11: настройки Vitest
  test: {
    fileParallelism: false, // сценарии с вводом текста чувствительны к нагрузке на CPU
    environment: 'jsdom',            // «браузер» для тестов
    globals: true,                   // describe/it/expect доступны без импорта; RTL сам чистит DOM после каждого теста
    setupFiles: './src/tests/setup.js', // подключает jest-dom матчеры
  },
});
