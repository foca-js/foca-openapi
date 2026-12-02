import { afterEach, beforeEach, expect, test, vitest, type Mock } from 'vitest';
import { methods } from '../../src';
import { utils } from '../../src/utils';
import { fetchAdapter } from '../../src/adapters/fetch';

const originalFetch = globalThis.fetch;
let spy: Mock;

beforeEach(() => {
  spy = vitest.fn().mockResolvedValueOnce({
    ok: true,
    json: () => {
      return { foo: 'bar' };
    },
    text: () => 'foo-bar',
  });
  globalThis.fetch = spy;
});

afterEach(() => {
  globalThis.fetch = originalFetch;
});

test.each(methods)('常规请求 %s', async (method) => {
  const adapter = fetchAdapter({ baseURL: 'http://example.com' });
  const response = await adapter.request(
    {
      uri: '/foo',
      method,
      requestBodyType: 'application/json',
      responseType: 'json',
      headers: {},
      timeout: 2000,
    },
    utils,
  );
  expect(response).toMatchObject({ foo: 'bar' });
  expect(spy).toHaveBeenCalledWith('http://example.com/foo', {
    body: undefined,
    credentials: 'omit',
    headers: {},
    method,
  });
});

test('credentials=true时转换成same-origin', async () => {
  const adapter = fetchAdapter({ baseURL: 'http://example.com' });
  const response = await adapter.request(
    {
      uri: '/foo',
      method: 'get',
      requestBodyType: 'application/json',
      responseType: 'json',
      headers: {},
      credentials: true,
    },
    utils,
  );
  expect(response).toMatchObject({ foo: 'bar' });
  expect(spy).toHaveBeenCalledWith('http://example.com/foo', {
    body: undefined,
    credentials: 'same-origin',
    headers: {},
    method: 'get',
  });
});

test('credentials是字符串直接使用', async () => {
  const adapter = fetchAdapter({ baseURL: 'http://example.com' });
  const response = await adapter.request(
    {
      uri: '/foo',
      method: 'get',
      requestBodyType: 'application/json',
      responseType: 'json',
      headers: {},
      credentials: 'include',
    },
    utils,
  );
  expect(response).toMatchObject({ foo: 'bar' });
  expect(spy).toHaveBeenCalledWith('http://example.com/foo', {
    body: undefined,
    credentials: 'include',
    headers: {},
    method: 'get',
  });
});

test('字符串类型的响应', async () => {
  const adapter = fetchAdapter({ baseURL: 'http://example.com' });
  const response = await adapter.request(
    {
      uri: '/foo',
      method: 'get',
      requestBodyType: 'application/json',
      responseType: 'text',
      headers: {},
      credentials: true,
    },
    utils,
  );
  expect(response).toBe('foo-bar');
});

test('string body 不进行 JSON.stringify', async () => {
  const adapter = fetchAdapter({ baseURL: 'http://example.com' });
  await adapter.request(
    {
      uri: '/foo',
      method: 'post',
      body: 'plain-text',
      requestBodyType: 'text/plain',
      responseType: 'json',
      headers: { 'Content-Type': 'text/plain' },
    },
    utils,
  );
  expect(spy).toHaveBeenCalledWith(
    'http://example.com/foo',
    expect.objectContaining({
      body: 'plain-text',
      method: 'post',
    }),
  );
});

test('布尔值和数组 body 做 JSON 序列化', async () => {
  const adapter = fetchAdapter({ baseURL: 'http://example.com' });
  await adapter.request(
    {
      uri: '/foo',
      method: 'post',
      body: false,
      requestBodyType: 'application/json',
      responseType: 'json',
      headers: {},
    },
    utils,
  );
  expect(spy).toHaveBeenCalledWith(
    'http://example.com/foo',
    expect.objectContaining({ body: 'false' }),
  );

  spy.mockClear();
  spy.mockResolvedValueOnce({
    ok: true,
    json: () => ({ foo: 'bar' }),
    text: () => 'foo-bar',
  });
  await adapter.request(
    {
      uri: '/foo',
      method: 'post',
      body: [1, 2],
      requestBodyType: 'application/json',
      responseType: 'json',
      headers: {},
    },
    utils,
  );
  expect(spy).toHaveBeenCalledWith(
    'http://example.com/foo',
    expect.objectContaining({ body: '[1,2]' }),
  );
});

test('SSE 响应按事件返回', async () => {
  spy.mockReset();
  const payload = 'event: token\ndata: {"text":"hi"}\n\ndata: done\n\n';
  spy.mockResolvedValueOnce({
    ok: true,
    body: new ReadableStream({
      start(controller) {
        controller.enqueue(new TextEncoder().encode(payload));
        controller.close();
      },
    }),
    json: () => ({ foo: 'bar' }),
    text: () => payload,
  });
  const adapter = fetchAdapter({ baseURL: 'http://example.com' });
  const response = await adapter.request(
    {
      uri: '/sse',
      method: 'get',
      requestBodyType: 'application/json',
      responseType: 'sse',
      headers: {},
    },
    utils,
  );
  const events = [];
  for await (const event of response) events.push(event);
  expect(events).toEqual([
    { event: 'token', data: { text: 'hi' } },
    { event: 'message', data: 'done' },
  ]);
});

test('Blob body 原样传递', async () => {
  const adapter = fetchAdapter({ baseURL: 'http://example.com' });
  const blob = new Blob(['file'], { type: 'application/octet-stream' });
  await adapter.request(
    {
      uri: '/foo',
      method: 'post',
      body: blob,
      requestBodyType: 'application/octet-stream',
      responseType: 'json',
      headers: {},
    },
    utils,
  );
  expect(spy).toHaveBeenCalledWith(
    'http://example.com/foo',
    expect.objectContaining({
      body: blob,
      method: 'post',
    }),
  );
});
