import { defineConfig } from 'vite';
import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import tailwindcss from '@tailwindcss/vite';

// Every .html file in the project root is a page
const pages = Object.fromEntries(
  readdirSync(__dirname)
    .filter((f) => f.endsWith('.html'))
    .map((f) => [f.replace('.html', ''), resolve(__dirname, f)]),
);

export default defineConfig({
  // Relative base so the build works on GitHub Pages under /<repo>/
  base: './',
  plugins: [tailwindcss()],
  build: { rollupOptions: { input: pages } },
});
