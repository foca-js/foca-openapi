import { expect, test, vitest } from 'vitest';
import { pathToOpenapi } from '../../src/lib/path-to-openapi';
import path from 'node:path';
import { readFileSync } from 'node:fs';
import axios from 'foca-axios';
import type { OpenapiV3Document } from '../../src/lib/openapi-document';

test('从本地获取json', async () => {
  const result = await pathToOpenapi('./generator/openapi.json');
  await expect(JSON.stringify(result)).toMatchFileSnapshot(
    path.resolve('generator', 'openapi.json'),
  );
});

test('从本地获取yaml', async () => {
  const result = await pathToOpenapi('./generator/openapi.yaml');
  await expect(JSON.stringify(result)).toMatchFileSnapshot(
    path.resolve('generator', 'openapi.json'),
  );
});

test('从远程获取', async () => {
  const originalFetch = axios.request;
  axios.request = vitest.fn().mockImplementation(async () => {
    return readFileSync(path.resolve('generator', 'openapi.json'), 'utf8');
  });
  const result = await pathToOpenapi('http://example.com');
  await expect(JSON.stringify(result)).toMatchFileSnapshot(
    path.resolve('generator', 'openapi.json'),
  );
  axios.request = originalFetch;
});

test('支持加载事件', async () => {
  let eventDocs: OpenapiV3Document | undefined;
  const result = await pathToOpenapi('./generator/openapi.json', (docs) => {
    eventDocs = docs;
  });
  expect(result).toBe(eventDocs);
  await expect(JSON.stringify(result)).toMatchFileSnapshot(
    path.resolve('generator', 'openapi.json'),
  );
});

test('解析失败则直接报错', async () => {
  await expect(() => pathToOpenapi('./generator/cli.ts')).rejects.toThrowError();
});
