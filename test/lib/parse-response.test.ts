import { expect, test } from 'vitest';
import { getBasicDocument } from '../mocks/get-basic-document';
import { parseResponse } from '../../src/lib/parse-response';

test('从response字段获取', () => {
  const docs = getBasicDocument({
    '/': {
      get: {
        responses: {
          200: {
            description: '',
            content: {
              'application/json': {
                schema: { type: 'object', properties: { foo: { type: 'string' } } },
              },
            },
          },
        },
      },
    },
  });
  const result = parseResponse(docs, docs.paths['/']!.get!);
  expect(result).toMatchInlineSnapshot(`
    {
      "response": {
        "types": [
          "({ "foo"?: (string) })",
        ],
      },
      "responseTypes": [
        "application/json",
      ],
    }
  `);
});

test('只保留2xx状态', () => {
  const docs = getBasicDocument({
    '/': {
      get: {
        responses: {
          200: {
            description: '',
            content: {
              'application/json': {
                schema: { type: 'object', properties: { foo: { type: 'string' } } },
              },
            },
          },
          '20x': {
            description: '',
            content: {
              'application/json': {
                schema: { type: 'object', properties: { foo1: { type: 'string' } } },
              },
            },
          },
          400: {
            description: '',
            content: {
              'application/json': {
                schema: { type: 'object', properties: { foo2: { type: 'string' } } },
              },
            },
          },
        },
      },
    },
  });
  const result = parseResponse(docs, docs.paths['/']!.get!);
  expect(result).toMatchInlineSnapshot(`
    {
      "response": {
        "types": [
          "({ "foo"?: (string) })",
          "({ "foo1"?: (string) })",
        ],
      },
      "responseTypes": [
        "application/json",
      ],
    }
  `);
});

test('有2xx时丢弃default', () => {
  const docs = getBasicDocument({
    '/': {
      get: {
        responses: {
          200: {
            description: '',
            content: {
              'application/json': {
                schema: { type: 'object', properties: { foo: { type: 'string' } } },
              },
            },
          },
          default: {
            description: '',
            content: {
              'application/json': {
                schema: { type: 'object', properties: { error: { type: 'string' } } },
              },
            },
          },
        },
      },
    },
  });
  const result = parseResponse(docs, docs.paths['/']!.get!);
  expect(result.response.types).toEqual(['({ "foo"?: (string) })']);
});

test('无2xx时回退使用default', () => {
  const docs = getBasicDocument({
    '/': {
      get: {
        responses: {
          400: {
            description: '',
            content: {
              'application/json': {
                schema: { type: 'object', properties: { bad: { type: 'string' } } },
              },
            },
          },
          default: {
            description: '',
            content: {
              'application/json': {
                schema: { type: 'object', properties: { ok: { type: 'string' } } },
              },
            },
          },
        },
      },
    },
  });
  const result = parseResponse(docs, docs.paths['/']!.get!);
  expect(result.response.types).toEqual(['({ "ok"?: (string) })']);
});

test('response 上下文去掉 writeOnly 字段', () => {
  const docs = getBasicDocument({
    '/': {
      get: {
        responses: {
          200: {
            description: '',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['id', 'password'],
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
    },
  });

  const result = parseResponse(docs, docs.paths['/']!.get!);
  expect(result.response.types[0]).toBe('({ "id": (number);"name"?: (string) })');
});

test('itemSchema 作为顺序响应的类型', () => {
  const docs = getBasicDocument({
    '/': {
      get: {
        responses: {
          200: {
            description: '',
            content: {
              'text/event-stream': {
                schema: { type: 'string' },
                itemSchema: {
                  type: 'object',
                  required: ['event'],
                  properties: {
                    event: { type: 'string' },
                    data: { type: ['string', 'null'] },
                  },
                },
              },
            },
          },
        },
      },
    },
  });
  const result = parseResponse(docs, docs.paths['/']!.get!);
  expect(result.responseTypes).toEqual(['text/event-stream']);
  expect(result.response.types).toEqual([
    '({ "event": (string);"data"?: (string | null) })',
  ]);
});

test('*/* 类型被忽略', () => {
  const docs = getBasicDocument({
    '/': {
      get: {
        responses: {
          200: {
            description: '',
            content: {
              '*/*': {
                schema: { type: 'object', properties: { foo: { type: 'string' } } },
              },
            },
          },
        },
      },
    },
  });
  const result = parseResponse(docs, docs.paths['/']!.get!);
  expect(result).toMatchInlineSnapshot(`
    {
      "response": {
        "types": [
          "({ "foo"?: (string) })",
        ],
      },
      "responseTypes": [],
    }
  `);
});
