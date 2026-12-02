import { expect, test, vitest } from 'vitest';
import type Taro from '@tarojs/taro';
import { utils } from '../../src/utils';
import { taroAdapter } from '../../src/adapters/taro';

const chunk = (text: string) => {
  const bytes = new TextEncoder().encode(text);
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
};

const sseOpts = {
  uri: '/sse',
  method: 'get' as const,
  requestBodyType: 'application/json',
  responseType: 'sse' as const,
  headers: {},
};

test('分块回调解析成 SSE 事件', async () => {
  const listeners: Array<(result: { data: ArrayBuffer }) => void> = [];
  let resolveTask: (result: Taro.request.SuccessCallbackResult) => void = () => undefined;
  const task = new Promise<Taro.request.SuccessCallbackResult>((resolve) => {
    resolveTask = resolve;
  }) as Taro.RequestTask<unknown>;
  task.abort = vitest.fn();
  task.onChunkReceived = (callback) => {
    listeners.push(callback);
  };
  task.offChunkReceived = () => undefined;
  task.onHeadersReceived = () => undefined;
  task.offHeadersReceived = () => undefined;

  const request = vitest.fn(() => task) as typeof Taro.request;
  const adapter = taroAdapter({ request });
  const pending = adapter.request(sseOpts, utils);

  expect(request).toHaveBeenCalledWith(expect.objectContaining({ enableChunked: true }));
  listeners[0]?.({ data: chunk('data: {"ok":true}\n\n') });
  resolveTask({ statusCode: 200, data: '', header: {}, errMsg: '' });

  const events = [];
  for await (const event of await pending) events.push(event);
  expect(events).toEqual([{ event: 'message', data: { ok: true } }]);
});

test('没有分块回调时失败', async () => {
  const task = Promise.resolve({
    statusCode: 200,
    data: '',
    header: {},
    errMsg: '',
  }) as Taro.RequestTask<unknown>;
  task.abort = vitest.fn();
  task.onHeadersReceived = () => undefined;
  task.offHeadersReceived = () => undefined;
  const adapter = taroAdapter({ request: (() => task) as typeof Taro.request });

  await expect(adapter.request(sseOpts, utils)).rejects.toThrow(
    '当前环境无法读取 SSE 流',
  );
  expect(task.abort).toHaveBeenCalledOnce();
});
