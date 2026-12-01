import { readFileSync } from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { expect, test } from 'vitest';
import { generateTemplate } from '../../src/lib/generate-template';
import { openapi30CompleteDocument } from '../fixtures/openapi-3.0-complete';

const snapshotDir = path.resolve('test/fixtures/snapshots');
const projectRoot = path.resolve('.');

/** 去掉 @ts-nocheck 后，用当前源码检查生成结果能否赋给 request() */
const typecheckGenerated = (filePath: string) => {
  const source = readFileSync(filePath, 'utf8').replace('// @ts-nocheck\n', '');
  const options: ts.CompilerOptions = {
    strict: true,
    noEmit: true,
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    skipLibCheck: true,
    baseUrl: projectRoot,
    paths: { 'foca-openapi': ['src/index.ts'] },
    esModuleInterop: true,
    verbatimModuleSyntax: true,
    noImplicitOverride: true,
    noUnusedLocals: true,
    noUnusedParameters: true,
    noUncheckedIndexedAccess: true,
    noPropertyAccessFromIndexSignature: true,
    lib: ['lib.es2023.d.ts'],
    types: ['node'],
  };

  const sameFile = (fileName: string) =>
    path.resolve(fileName) === path.resolve(filePath);
  const host = ts.createCompilerHost(options, true);
  const getSourceFile = host.getSourceFile.bind(host);
  host.getSourceFile = (fileName, languageVersion, onError, shouldCreate) => {
    if (sameFile(fileName)) {
      return ts.createSourceFile(fileName, source, languageVersion, true);
    }
    return getSourceFile(fileName, languageVersion, onError, shouldCreate);
  };
  const readFile = host.readFile.bind(host);
  host.readFile = (fileName) => (sameFile(fileName) ? source : readFile(fileName));

  const program = ts.createProgram([filePath], options, host);
  const checked = program.getSourceFile(filePath);
  if (!checked || checked.text.includes('@ts-nocheck')) {
    throw new Error(`类型检查没有覆盖去掉 nocheck 的生成结果: ${filePath}`);
  }
  return ts
    .getPreEmitDiagnostics(program)
    .filter((diagnostic) => !diagnostic.file || sameFile(diagnostic.file.fileName))
    .map((diagnostic) => {
      const position =
        diagnostic.file && diagnostic.start != null
          ? diagnostic.file.getLineAndCharacterOfPosition(diagnostic.start)
          : undefined;
      const at = position ? `${position.line + 1}:${position.character + 1} ` : '';
      return `${at}${ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n')}`;
    });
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
