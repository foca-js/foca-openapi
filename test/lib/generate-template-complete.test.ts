import path from 'node:path';
import { expect, test } from 'vitest';
import { generateTemplate } from '../../src/lib/generate-template';
import { openapi30CompleteDocument } from '../fixtures/openapi-3.0-complete';

const snapshotDir = path.resolve('test/fixtures/snapshots');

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
