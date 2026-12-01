import { expect, expectTypeOf, test } from 'vitest';
import { utils } from '../src/utils';
import type { RequestBody } from '../src/lib/adapter';

test('查询字符串', () => {
  const result = utils.uriConcatQuery('/users', {
    foo: ['bar', 'baz'],
    age: 3,
  });
  expect(result).toMatchInlineSnapshot(`"/users?age=3&foo[]=bar&foo[]=baz"`);
});

test('拼接符号', () => {
  expect(utils.uriConcatQuery('/users?', { foo: 'bar' })).toMatchInlineSnapshot(
    `"/users?foo=bar"`,
  );
  expect(utils.uriConcatQuery('/users?ok', { foo: 'bar' })).toMatchInlineSnapshot(
    `"/users?ok&foo=bar"`,
  );
});

test('formatBody 透传 string / Blob / FormData', () => {
  const blob = new Blob(['x'], { type: 'text/plain' });
  const form = new FormData();
  form.append('a', '1');

  expect(utils.formatBody('text/plain', 'hello')).toBe('hello');
  expect(utils.formatBody('application/octet-stream', blob)).toBe(blob);
  expect(utils.formatBody('multipart/form-data', form)).toBe(form);
  expect(utils.formatBody('text/plain', '')).toBe('');
});

test('formatBody 对象在非 multipart 时原样返回', () => {
  const body = { foo: 'bar' };
  expect(utils.formatBody('application/json', body)).toBe(body);
});

test('RequestBody 接受布尔值、数字和数组', () => {
  expectTypeOf<boolean>().toMatchTypeOf<RequestBody>();
  expectTypeOf<number>().toMatchTypeOf<RequestBody>();
  expectTypeOf<number[]>().toMatchTypeOf<RequestBody>();
  expectTypeOf<(string | null)[][]>().toMatchTypeOf<RequestBody>();
  expectTypeOf<{ file: Blob; name?: string }>().toMatchTypeOf<RequestBody>();
});

test('formatBody 透传数字、布尔、null 和数组', () => {
  expect(utils.formatBody('application/json', 0)).toBe(0);
  expect(utils.formatBody('application/json', false)).toBe(false);
  expect(utils.formatBody('application/json', null)).toBe(null);
  const list = [1, 2];
  expect(utils.formatBody('application/json', list)).toBe(list);
});
