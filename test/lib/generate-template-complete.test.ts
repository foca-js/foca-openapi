import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { expect, test } from 'vitest';
import { generateTemplate } from '../../src/lib/generate-template';
import { openapi30CompleteDocument } from '../fixtures/openapi-3.0-complete';

const snapshotDir = path.resolve('test/fixtures/snapshots');
const projectRoot = path.resolve('.');
const tscPath = path.join(
  path.dirname(createRequire(import.meta.url).resolve('typescript/package.json')),
  'bin/tsc',
);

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

test('OpenAPI 3.0 完整文档 → rest 模式快照', async () => {
  const result = await generateTemplate(openapi30CompleteDocument, {
    projectName: 'complete',
    classMode: 'rest',
  });

  await expect(result['complete']).toMatchFileSnapshot(
    path.join(snapshotDir, 'openapi-3.0-complete.rest.ts'),
  );
});

test('OpenAPI 3.0 完整文档 → rpc 模式快照', async () => {
  const result = await generateTemplate(openapi30CompleteDocument, {
    projectName: 'complete',
    classMode: 'rpc',
    rpcName: 'operationId',
  });

  await expect(result['complete']).toMatchFileSnapshot(
    path.join(snapshotDir, 'openapi-3.0-complete.rpc.ts'),
  );
});

test('OpenAPI 3.0 完整文档 → rpc-group 模式快照', async () => {
  const result = await generateTemplate(openapi30CompleteDocument, {
    projectName: 'complete',
    classMode: 'rpc-group',
  });

  await expect(result['complete']).toMatchFileSnapshot(
    path.join(snapshotDir, 'openapi-3.0-complete.rpc-group.ts'),
  );
});

test('完整文档快照去掉 nocheck 后能通过类型检查', () => {
  const files = [
    'openapi-3.0-complete.rest.ts',
    'openapi-3.0-complete.rpc.ts',
    'openapi-3.0-complete.rpc-group.ts',
    'openapi-3.0-complete.loose-number.ts',
  ];

  const errors = files.flatMap((file) =>
    typecheckGenerated(path.join(snapshotDir, file)).map(
      (message) => `${file}: ${message}`,
    ),
  );
  expect(errors).toEqual([]);
});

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
