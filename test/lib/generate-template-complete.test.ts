import { execFileSync } from 'node:child_process';
import {
  existsSync,
  mkdtempSync,
  readdirSync,
  rmSync,
  writeFileSync,
  readFileSync,
} from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { expect, test } from 'vitest';
import { generateTemplate } from '../../src/lib/generate-template';
import type { OpenapiV3Document } from '../../src/lib/openapi-document';
import {
  openapi30CompleteDocument,
  openapi31CompleteDocument,
  openapi32CompleteDocument,
} from '../fixtures';

const snapshotDir = path.resolve('test/fixtures/snapshots');
const projectRoot = path.resolve('.');
const tscPath = path.join(
  path.dirname(createRequire(import.meta.url).resolve('typescript/package.json')),
  'bin/tsc',
);

/** 3.1/3.2 fixture 的标量类型和生成器内部结构不是同一个声明，先收成生成器文档 */
const asV3 = (docs: unknown) => docs as OpenapiV3Document;

/** 去掉 @ts-nocheck 后，用 tsc 检查生成结果能否赋给 request() */
const typecheckGenerated = (filePath: string) => {
  const source = readFileSync(filePath, 'utf8').replace('// @ts-nocheck\n', '');
  const dir = mkdtempSync(path.join(projectRoot, '.tmp-typecheck-'));
  const generatedFile = path.join(dir, 'generated.ts');
  const configFile = path.join(dir, 'tsconfig.json');
  const indexPath = path.relative(dir, path.join(projectRoot, 'src/index.ts'));

  writeFileSync(generatedFile, source);
  writeFileSync(
    configFile,
    JSON.stringify({
      compilerOptions: {
        strict: true,
        noEmit: true,
        target: 'ES2022',
        module: 'ESNext',
        moduleResolution: 'Bundler',
        skipLibCheck: true,
        lib: ['ES2023'],
        types: ['node'],
        typeRoots: [path.join(projectRoot, 'node_modules/@types')],
        paths: {
          'foca-openapi': [indexPath.startsWith('.') ? indexPath : `./${indexPath}`],
        },
        esModuleInterop: true,
        verbatimModuleSyntax: true,
        noImplicitOverride: true,
        noUnusedLocals: true,
        noUnusedParameters: true,
        noUncheckedIndexedAccess: true,
        noPropertyAccessFromIndexSignature: true,
      },
      files: ['generated.ts'],
    }),
  );

  try {
    execFileSync(process.execPath, [tscPath, '-p', configFile], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    return [] as string[];
  } catch (error) {
    const output = error as { stdout?: string; stderr?: string };
    const text = `${output.stdout ?? ''}${output.stderr ?? ''}`.trim();
    return text
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => line.replace(generatedFile, path.basename(filePath)));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
};

const snapshotModes = [
  {
    name: 'rest',
    config: { projectName: 'complete', classMode: 'rest' as const },
  },
  {
    name: 'rpc',
    config: {
      projectName: 'complete',
      classMode: 'rpc' as const,
      rpcName: 'operationId' as const,
    },
  },
  {
    name: 'rpc-group',
    config: { projectName: 'complete', classMode: 'rpc-group' as const },
  },
] as const;

for (const { version, docs } of [
  { version: '3.0', docs: openapi30CompleteDocument },
  { version: '3.1', docs: openapi31CompleteDocument },
  { version: '3.2', docs: openapi32CompleteDocument },
] as const) {
  for (const mode of snapshotModes) {
    test(`OpenAPI ${version} 完整文档 → ${mode.name} 模式快照`, async () => {
      const result = await generateTemplate(asV3(docs), mode.config);
      await expect(result['complete']).toMatchFileSnapshot(
        path.join(snapshotDir, `openapi-${version}-complete.${mode.name}.ts`),
      );
    });
  }
}

test('OpenAPI 3.0 完整文档 → looseInputNumber 快照', async () => {
  const result = await generateTemplate(openapi30CompleteDocument, {
    projectName: 'complete',
    classMode: 'rest',
    looseInputNumber: true,
  });

  await expect(result['complete']).toMatchFileSnapshot(
    path.join(snapshotDir, 'openapi-3.0-complete.loose-number.ts'),
  );
});

test('完整文档快照去掉 nocheck 后能通过类型检查', () => {
  const expected = [
    'openapi-3.0-complete.rest.ts',
    'openapi-3.0-complete.rpc.ts',
    'openapi-3.0-complete.rpc-group.ts',
    'openapi-3.0-complete.loose-number.ts',
    'openapi-3.1-complete.rest.ts',
    'openapi-3.1-complete.rpc.ts',
    'openapi-3.1-complete.rpc-group.ts',
    'openapi-3.2-complete.rest.ts',
    'openapi-3.2-complete.rpc.ts',
    'openapi-3.2-complete.rpc-group.ts',
  ];
  const present = new Set(readdirSync(snapshotDir));
  expect(expected.filter((file) => !present.has(file))).toEqual([]);

  const errors = expected.flatMap((file) => {
    const filePath = path.join(snapshotDir, file);
    if (!existsSync(filePath)) return [`${file}: missing snapshot`];
    return typecheckGenerated(filePath).map((message) => `${file}: ${message}`);
  });
  expect(errors).toEqual([]);
});
