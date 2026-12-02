import { beforeAll, expect, test, vitest } from 'vitest';
import { utils } from '../../src/utils';

const chunk = (text: string) => {
  const bytes = new TextEncoder().encode(text);
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
};

beforeAll(() => {
  (globalThis as { uni?: unknown }).uni = { request: () => ({ abort() {} }) };
});

const sseOpts = {
  uri: '/sse',
  method: 'get' as const,
  requestBodyType: 'application/json',
  responseType: 'sse' as const,
  headers: {},
};

test('分块回调解析成 SSE 事件', async () => {
  const { uniappAdapter } = await import('../../src/adapters/uniapp');
  const listeners: Array<(result: { data: ArrayBuffer }) => void> = [];
  const request = vitest.fn((options: UniApp.RequestOptions) => {
    const task = {
      abort: vitest.fn(),
      onChunkReceived: (callback: (result: { data: ArrayBuffer }) => void) => {
        listeners.push(callback);
      },
    };
    queueMicrotask(() => {
      listeners[0]?.({ data: chunk('event: token\ndata: hi\n\n') });
      options.success?.({
        statusCode: 200,
        data: '',
        header: {},
        cookies: [],
      });
    });
    return task;
  });
  const adapter = uniappAdapter({ request: request as unknown as typeof uni.request });
  const events = [];
  for await (const event of await adapter.request(sseOpts, utils)) events.push(event);

  expect(request).toHaveBeenCalledWith(
    expect.objectContaining({ enableChunked: true, success: expect.any(Function) }),
  );
  expect(events).toEqual([{ event: 'token', data: 'hi' }]);
});

test('没有分块回调时失败', async () => {
  const { uniappAdapter } = await import('../../src/adapters/uniapp');
  const abort = vitest.fn();
  const request = vitest.fn(() => ({ abort }) as unknown as UniApp.RequestTask);
  const adapter = uniappAdapter({ request: request as unknown as typeof uni.request });

  await expect(adapter.request(sseOpts, utils)).rejects.toThrow(
    '当前环境无法读取 SSE 流',
  );
  expect(abort).toHaveBeenCalledOnce();
});
