import { readdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'tsdown';

rmSync('dist', { recursive: true, force: true });
rmSync('adapters', { recursive: true, force: true });

const adapterEntries = readdirSync(path.resolve('src', 'adapters')).map(
  (filename) => 'src/adapters/' + filename,
);

const shared = {
  sourcemap: true,
  clean: false,
  platform: 'node' as const,
  tsconfig: './tsconfig.json',
  target: 'node22',
  deps: {
    neverBundle: true as const,
  },
};

export default defineConfig([
  {
    ...shared,
    entry: ['src/bin.ts'],
    format: ['esm'],
    dts: false,
    outExtensions: () => ({ js: '.mjs' }),
  },
  {
    ...shared,
    entry: ['src/index.ts'],
    format: ['cjs'],
    dts: true,
    outExtensions: () => ({ js: '.js', dts: '.d.ts' }),
  },
  {
    ...shared,
    entry: ['src/index.ts'],
    format: ['esm'],
    dts: false,
    outDir: 'dist/esm',
    outExtensions: () => ({ js: '.js' }),
    onSuccess: () => {
      writeFileSync('dist/esm/package.json', '{"type":"module"}\n');
    },
  },
  {
    ...shared,
    entry: adapterEntries,
    format: ['cjs'],
    dts: true,
    outDir: './adapters',
    outExtensions: () => ({ js: '.js', dts: '.d.ts' }),
  },
  {
    ...shared,
    entry: adapterEntries,
    format: ['esm'],
    dts: false,
    outDir: './adapters/esm',
    outExtensions: () => ({ js: '.js' }),
    onSuccess: () => {
      writeFileSync('adapters/esm/package.json', '{"type":"module"}\n');
    },
  },
]);
