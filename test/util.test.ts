import { expect, test } from 'vitest';
import { utils } from '../src/utils';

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
