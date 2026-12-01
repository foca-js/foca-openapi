import { expect, test } from 'vitest';
import { getBasicDocument } from '../mocks/get-basic-document';
import { parseRequestBody } from '../../src/lib/parse-request-body';

test('从requestBody字段获取', () => {
  const docs = getBasicDocument({
    '/': {
      get: {
        responses: {},
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { type: 'object', properties: { foo: { type: 'string' } } },
            },
          },
        },
      },
    },
  });

  const result = parseRequestBody(docs, docs.paths['/']!.get!);
  expect(result).toMatchInlineSnapshot(`
    {
      "body": {
        "optional": false,
        "types": [
          "({ "foo"?: (string) })",
        ],
      },
      "contentTypes": [
        "application/json",
      ],
    }
  `);
});

test('多个返回类型', () => {
  const docs = getBasicDocument({
    '/': {
      get: {
        responses: {},
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { type: 'object', properties: { foo: { type: 'string' } } },
            },
            'text/plain': { schema: { type: 'string' } },
          },
        },
      },
    },
  });

  const result = parseRequestBody(docs, docs.paths['/']!.get!);
  expect(result).toMatchInlineSnapshot(`
    {
      "body": {
        "optional": false,
        "types": [
          "({ "foo"?: (string) })",
          "(string)",
        ],
      },
      "contentTypes": [
        "application/json",
        "text/plain",
      ],
    }
  `);
});

test('没有requestBody则认为是选填的', () => {
  const docs = getBasicDocument({
    '/': {
      get: {
        responses: {},
      },
    },
  });

  const result = parseRequestBody(docs, docs.paths['/']!.get!);
  expect(result).toMatchInlineSnapshot(`
    {
      "body": {
        "optional": true,
        "types": [],
      },
      "contentTypes": [],
    }
  `);
});

test('没有schema则认为是选填的', () => {
  const docs = getBasicDocument({
    '/': {
      get: {
        responses: {},
        requestBody: {
          content: {
            'application/json': {},
          },
        },
      },
    },
  });

  const result = parseRequestBody(docs, docs.paths['/']!.get!);
  expect(result).toMatchInlineSnapshot(`
    {
      "body": {
        "optional": true,
        "types": [],
      },
      "contentTypes": [],
    }
  `);
});

test('*/* 类型被忽略', () => {
  const docs = getBasicDocument({
    '/': {
      get: {
        responses: {},
        requestBody: {
          required: true,
          content: {
            '*/*': {
              schema: { type: 'object', properties: { foo: { type: 'string' } } },
            },
          },
        },
      },
    },
  });

  const result = parseRequestBody(docs, docs.paths['/']!.get!);
  expect(result).toMatchInlineSnapshot(`
    {
      "body": {
        "optional": false,
        "types": [
          "({ "foo"?: (string) })",
        ],
      },
      "contentTypes": [],
    }
  `);
});

test('required 缺省时按 OpenAPI 默认为 false，body 可选', () => {
  const docs = getBasicDocument({
    '/': {
      post: {
        responses: {},
        requestBody: {
          content: {
            'application/json': {
              schema: { type: 'object', properties: { foo: { type: 'string' } } },
            },
          },
        },
      },
    },
  });

  const result = parseRequestBody(docs, docs.paths['/']!.post!);
  expect(result.body.optional).toBe(true);
  expect(result.body.types).toHaveLength(1);
});

test('required: false 时 body 可选', () => {
  const docs = getBasicDocument({
    '/': {
      post: {
        responses: {},
        requestBody: {
          required: false,
          content: {
            'application/json': {
              schema: { type: 'object', properties: { foo: { type: 'string' } } },
            },
          },
        },
      },
    },
  });

  const result = parseRequestBody(docs, docs.paths['/']!.post!);
  expect(result.body.optional).toBe(true);
});

test('request 上下文去掉 readOnly 字段', () => {
  const docs = getBasicDocument({
    '/': {
      post: {
        responses: {},
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['id', 'name'],
                properties: {
                  id: { type: 'integer', readOnly: true },
                  name: { type: 'string' },
                  password: { type: 'string', writeOnly: true },
                },
              },
            },
          },
        },
      },
    },
  });

  const result = parseRequestBody(docs, docs.paths['/']!.post!);
  expect(result.body.types[0]).toBe('({ "name": (string);"password"?: (string) })');
});

test('required: true 时 body 必填', () => {
  const docs = getBasicDocument({
    '/': {
      post: {
        responses: {},
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { type: 'object', properties: { foo: { type: 'string' } } },
            },
          },
        },
      },
    },
  });

  const result = parseRequestBody(docs, docs.paths['/']!.post!);
  expect(result.body.optional).toBe(false);
});
