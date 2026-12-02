import { defineConfig } from './src/define-config';

export default defineConfig([
  { url: './generator/openapi.json', projectName: 'foo' },
  { url: './generator/openapi.json', projectName: 'bar' },
]);
