import { expect, test } from 'vitest';
import { getBasicDocument } from '../mocks/get-basic-document';
import { parseParameters } from '../../src/lib/parse-parameters';

const docs = getBasicDocument({
  '/': {
    parameters: [
      {
        name: 'bazz',
        in: 'query',
        required: true,
        schema: { type: 'string' },
      },
    ],
    get: {
      responses: {},
      parameters: [
        {
          name: 'foo',
          in: 'query',
          required: true,
          schema: { type: 'integer' },
        },
        {
          name: 'id',
          in: 'path',
          required: true,
          schema: { type: 'integer' },
        },
        {
          name: 'bar',
          in: 'query',
          required: false,
          schema: { type: 'integer' },
        },
        { $ref: '#/components/parameters/refA' },
        { $ref: '#/components/parameters/refB' },
        { $ref: '#/components/parameters/refC' },
      ],
    },
  },
});

docs.components = {
  parameters: {
    refA: {
      name: 'ref_a',
      in: 'query',
      required: false,
      schema: { type: 'integer' },
    },
    refB: {
      name: 'ref_b',
      in: 'path',
      required: true,
      schema: { type: 'integer' },
    },
    refC: {
      name: 'ref_c',
      in: 'path',
      required: true,
      schema: { type: 'integer', nullable: true },
    },
  },
};

test('解析查询字符串', () => {
  expect(parseParameters(docs, docs.paths['/']!, docs.paths['/']!.get!, 'query', false))
    .toMatchInlineSnapshot(`
    {
      "optional": false,
      "types": [
        "{ foo: (number)
          ;
    bar?: (number)
          ;
    ref_a?: (number)
          ;
    bazz: (string)
           }",
      ],
    }
  `);

  expect(parseParameters(docs, docs.paths['/']!, docs.paths['/']!.get!, 'query', true))
    .toMatchInlineSnapshot(`
      {
        "optional": false,
        "types": [
          "{ foo: (number | string.Number)
            ;
      bar?: (number | string.Number)
            ;
      ref_a?: (number | string.Number)
            ;
      bazz: (string)
             }",
        ],
      }
    `);
});

test('解析路径参数', () => {
  expect(parseParameters(docs, docs.paths['/']!, docs.paths['/']!.get!, 'path', false))
    .toMatchInlineSnapshot(`
      {
        "optional": false,
        "types": [
          "{ id: (number)
            ;
      ref_b: (number)
            ;
      ref_c: (number | null)
             }",
        ],
      }
    `);

  expect(parseParameters(docs, docs.paths['/']!, docs.paths['/']!.get!, 'path', true))
    .toMatchInlineSnapshot(`
      {
        "optional": false,
        "types": [
          "{ id: (number | string.Number)
            ;
      ref_b: (number | string.Number)
            ;
      ref_c: (number | string.Number | null)
             }",
        ],
      }
    `);
});

test('未找到参数则变成可选', () => {
  const result = parseParameters(docs, docs.paths['/']!, docs.paths['/']!.get!, 'path_a');
  expect(result).toMatchInlineSnapshot(`
    {
      "optional": true,
      "types": [],
    }
  `);
});

test('没有 schema 时从 content 取类型', () => {
  const docs = getBasicDocument({
    '/': {
      get: {
        parameters: [
          {
            name: 'filter',
            in: 'query',
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['type'],
                  properties: {
                    type: { type: 'string' },
                    color: { type: 'string' },
                    id: { type: 'integer', readOnly: true },
                  },
                },
              },
            },
          },
          {
            name: 'empty',
            in: 'query',
            content: {
              'application/json': {},
            },
          },
        ],
        responses: {},
      },
    },
  });
  const result = parseParameters(docs, docs.paths['/']!, docs.paths['/']!.get!, 'query');
  expect(result).toMatchInlineSnapshot(`
    {
      "optional": false,
      "types": [
        "{ filter: ({ "type": (string);"color"?: (string) })
           }",
      ],
    }
  `);
});

test('解析 header，非法标识符会加引号', () => {
  const docs = getBasicDocument({
    '/': {
      parameters: [
        {
          name: 'X-Trace',
          in: 'header',
          schema: { type: 'string' },
        },
      ],
      get: {
        parameters: [
          {
            name: 'X-Request-Id',
            in: 'header',
            required: true,
            description: '请求追踪',
            schema: { type: 'string' },
          },
          {
            name: 'X-Count',
            in: 'header',
            schema: { type: 'integer' },
          },
        ],
        responses: {},
      },
    },
  });
  expect(parseParameters(docs, docs.paths['/']!, docs.paths['/']!.get!, 'header', true))
    .toMatchInlineSnapshot(`
      {
        "optional": false,
        "types": [
          "{ 
      /**
      * 请求追踪
      */
      "X-Request-Id": (string)
            ;
      "X-Count"?: (number | string.Number)
            ;
      "X-Trace"?: (string)
             }",
        ],
      }
    `);
});

test('允许参数内没有schema结构', () => {
  const docs = getBasicDocument({
    '/': {
      get: {
        parameters: [
          {
            name: 'foo',
            in: 'query',
            required: true,
          },
          {
            name: 'bar',
            in: 'query',
            required: true,
            schema: { type: 'string' },
          },
        ],
        responses: {},
      },
    },
  });
  const result = parseParameters(docs, docs.paths['/']!, docs.paths['/']!.get!, 'query');
  expect(result).toMatchInlineSnapshot(`
    {
      "optional": false,
      "types": [
        "{ bar: (string)
           }",
      ],
    }
  `);
});

test('所有结构都不是必填时，optional=true', () => {
  const docs = getBasicDocument({
    '/': {
      get: {
        parameters: [
          {
            name: 'foo',
            in: 'query',
            required: false,
            schema: { type: 'string' },
          },
          {
            name: 'bar',
            in: 'query',
            required: false,
            schema: { type: 'string' },
          },
        ],
        responses: {},
      },
    },
  });
  const result = parseParameters(docs, docs.paths['/']!, docs.paths['/']!.get!, 'query');
  expect(result).toMatchInlineSnapshot(`
    {
      "optional": true,
      "types": [
        "{ foo?: (string)
          ;
    bar?: (string)
           }",
      ],
    }
  `);
});

test('querystring 表示整段 query', () => {
  const docs = getBasicDocument({
    '/': {
      get: {
        parameters: [
          {
            name: 'ignored',
            in: 'querystring',
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['status'],
                  properties: {
                    status: { type: 'string' },
                    q: { type: ['string', 'null'] },
                  },
                },
              },
            },
          },
        ],
        responses: {},
      },
    },
  });
  expect(parseParameters(docs, docs.paths['/']!, docs.paths['/']!.get!, 'query')).toEqual(
    {
      optional: false,
      types: ['({ "status": (string);"q"?: (string | null) })'],
    },
  );
});

test('包含描述', () => {
  const docs = getBasicDocument({
    '/': {
      get: {
        parameters: [
          {
            name: 'foo',
            in: 'query',
            required: false,
            description: 'foo-bar',
            deprecated: true,
            schema: { type: 'string' },
          },
        ],
        responses: {},
      },
    },
  });
  const result = parseParameters(docs, docs.paths['/']!, docs.paths['/']!.get!, 'query');
  expect(result).toMatchInlineSnapshot(`
    {
      "optional": true,
      "types": [
        "{ 
    /**
    * foo-bar
    * @deprecated
    */
    foo?: (string)
           }",
      ],
    }
  `);
});
