import { Readable } from 'node:stream';
import { expect, test, vitest } from 'vitest';
import { methods } from '../../src';
import { utils } from '../../src/utils';
import { axiosAdapter } from '../../src/adapters/axios';
import { Axios } from 'axios';

const axios = new Axios({ baseURL: 'http://example.com' });

test.each(methods)('常规请求 %s', async (method) => {
  const adapter = axiosAdapter(axios);
  const spy = vitest.spyOn(axios, 'request').mockImplementation(async () => {
    return {
      data: { foo: 'bar' },
    } as any;
  });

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
  expect(spy).toHaveBeenCalledWith({
    url: '/foo',
    data: undefined,
    headers: {},
    method,
    timeout: 2000,
    responseType: 'json',
    params: undefined,
    withCredentials: undefined,
  });

  spy.mockRestore();
});

test('credentials字符串转换为布尔值', async () => {
  const adapter = axiosAdapter(axios);
  const spy = vitest.spyOn(axios, 'request').mockImplementation(async () => {
    return {
      data: { foo: 'bar' },
    } as any;
  });
  await adapter.request(
    {
      uri: '/foo',
      method: 'get',
      requestBodyType: 'application/json',
      responseType: 'json',
      headers: {},
      credentials: 'same-origin',
      timeout: 2000,
    },
    utils,
  );
  expect(spy).toHaveBeenLastCalledWith({
    url: '/foo',
    data: undefined,
    headers: {},
    method: 'get',
    timeout: 2000,
    responseType: 'json',
    params: undefined,
    withCredentials: true,
  });

  await adapter.request(
    {
      uri: '/foo',
      method: 'get',
      requestBodyType: 'application/json',
      responseType: 'json',
      headers: {},
      credentials: 'include',
      timeout: 2000,
    },
    utils,
  );
  expect(spy).toHaveBeenLastCalledWith({
    url: '/foo',
    data: undefined,
    headers: {},
    method: 'get',
    timeout: 2000,
    responseType: 'json',
    params: undefined,
    withCredentials: true,
  });

  await adapter.request(
    {
      uri: '/foo',
      method: 'get',
      requestBodyType: 'application/json',
      responseType: 'json',
      headers: {},
      credentials: 'omit',
      timeout: 2000,
    },
    utils,
  );
  expect(spy).toHaveBeenLastCalledWith({
    url: '/foo',
    data: undefined,
    headers: {},
    method: 'get',
    timeout: 2000,
    responseType: 'json',
    params: undefined,
    withCredentials: false,
  });

  spy.mockRestore();
});

test('字符串类型的响应', async () => {
  const adapter = axiosAdapter(axios);
  const spy = vitest.spyOn(axios, 'request').mockImplementation(async () => {
    return {
      data: 'foo-bar',
    } as any;
  });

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

  spy.mockRestore();
});

test('Node 流按 SSE 事件返回', async () => {
  const adapter = axiosAdapter(axios);
  const spy = vitest.spyOn(axios, 'request').mockImplementation(async () => {
    return {
      data: Readable.from([Buffer.from('data: {"ok":true}\n\n')]),
    } as any;
  });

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
  expect(events).toEqual([{ event: 'message', data: { ok: true } }]);
  expect(spy).toHaveBeenCalledWith(expect.objectContaining({ responseType: 'stream' }));

  spy.mockRestore();
});

test('拿不到流时 SSE 失败', async () => {
  const adapter = axiosAdapter(axios);
  const spy = vitest.spyOn(axios, 'request').mockImplementation(async () => {
    return { data: 'event: x\ndata: 1\n\n' } as any;
  });

  await expect(
    adapter.request(
      {
        uri: '/sse',
        method: 'get',
        requestBodyType: 'application/json',
        responseType: 'sse',
        headers: {},
      },
      utils,
    ),
  ).rejects.toThrow('当前环境无法读取 SSE 流');

  spy.mockRestore();
});
