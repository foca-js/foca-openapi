import { describe, expect, test } from 'vitest';
import { createSchemaContext, parseSchema } from '../../src/lib/parse-schema';
import { getBasicDocument } from '../mocks/get-basic-document';

const docs = getBasicDocument();

describe('常规', () => {
  test('数字', () => {
    expect(parseSchema(docs, { type: 'number' })).toMatchInlineSnapshot(`"(number)"`);
    expect(parseSchema(docs, { type: 'integer' })).toMatchInlineSnapshot(`"(number)"`);
  });

  test('字符串', () => {
    const type = parseSchema(docs, { type: 'string' });
    expect(type).toMatchInlineSnapshot(`"(string)"`);
  });

  test('邮箱', () => {
    const type = parseSchema(docs, { type: 'string', format: 'email' });
    expect(type).toMatchInlineSnapshot(`"(string.Email)"`);
  });

  test('超链接', () => {
    const type = parseSchema(docs, { type: 'string', format: 'uri' });
    expect(type).toMatchInlineSnapshot(`"(string.Uri)"`);
  });

  test('布尔', () => {
    const type = parseSchema(docs, { type: 'boolean' });
    expect(type).toMatchInlineSnapshot(`"(boolean)"`);
  });

  test('数组', () => {
    const type = parseSchema(docs, { type: 'array', items: { type: 'string' } });
    expect(type).toMatchInlineSnapshot(`"(((string))[])"`);
  });

  test('对象数组', () => {
    const type = parseSchema(docs, {
      type: 'array',
      items: {
        type: 'object',
        properties: { foo: { type: 'string' } },
        required: ['foo'],
      },
    });
    expect(type).toMatchInlineSnapshot(`"((({ "foo": (string) }))[])"`);
  });

  test('对象', () => {
    const type = parseSchema(docs, {
      type: 'object',
      properties: { foo: { type: 'string' } },
    });
    expect(type).toMatchInlineSnapshot(`"({ "foo"?: (string) })"`);
  });

  test('对象属性包含描述', () => {
    const type = parseSchema(docs, {
      type: 'object',
      properties: { foo: { type: 'string', description: 'foo=bar' } },
    });
    expect(type).toMatchInlineSnapshot(`
      "({ 
      /**
      * foo=bar
      */
      "foo"?: (string) })"
    `);
  });

  test('对象属性包含特殊字符', () => {
    const type = parseSchema(docs, {
      type: 'object',
      properties: { '123foo': { type: 'string' } },
    });
    expect(type).toMatchInlineSnapshot(`"({ "123foo"?: (string) })"`);
  });

  test('空对象', () => {
    const type = parseSchema(docs, { type: 'object' });
    expect(type).toMatchInlineSnapshot(`"({  })"`);
  });

  test('文件', () => {
    const type = parseSchema(docs, { type: 'string', format: 'binary' });
    expect(type).toMatchInlineSnapshot(`"(Blob)"`);
  });

  test('枚举', () => {
    expect(
      parseSchema(docs, { enum: ['foo', 'bar', 'baz', 1, 2, true, false] }),
    ).toMatchInlineSnapshot(`"("foo" | "bar" | "baz" | 1 | 2 | true | false)"`);
  });

  test('bigint转为字符串', () => {
    const type = parseSchema(docs, { type: 'integer', format: 'int64' });
    expect(type).toMatchInlineSnapshot(`"(string.BigInt)"`);
  });

  test('时间', () => {
    expect(parseSchema(docs, { type: 'string', format: 'date' })).toMatchInlineSnapshot(
      `"(string.Date)"`,
    );
    expect(
      parseSchema(docs, { type: 'string', format: 'date-time' }),
    ).toMatchInlineSnapshot(`"(string.DateTime)"`);
    expect(parseSchema(docs, { type: 'string', format: 'time' })).toMatchInlineSnapshot(
      `"(string.Time)"`,
    );
  });

  test('ip', () => {
    expect(parseSchema(docs, { type: 'string', format: 'ipv4' })).toMatchInlineSnapshot(
      `"(string.IPv4)"`,
    );
    expect(parseSchema(docs, { type: 'string', format: 'ipv6' })).toMatchInlineSnapshot(
      `"(string.IPv6)"`,
    );
  });

  test('动态对象属性', () => {
    expect(
      parseSchema(docs, { type: 'object', additionalProperties: { type: 'string' } }),
    ).toMatchInlineSnapshot(`"({  } & { [key: string]: (string) })"`);

    expect(
      parseSchema(docs, {
        type: 'object',
        properties: { foo: { type: 'string' }, bar: { type: 'boolean' } },
        additionalProperties: { type: 'string' },
      }),
    ).toMatchInlineSnapshot(
      `"({ "foo"?: (string);"bar"?: (boolean) } & { [key: string]: (string) })"`,
    );

    expect(
      parseSchema(docs, {
        type: 'object',
        additionalProperties: {
          type: 'object',
          properties: { foo: { type: 'string' }, bar: { type: 'number' } },
        },
        nullable: true,
      }),
    ).toMatchInlineSnapshot(
      `"({  } & { [key: string]: ({ "foo"?: (string);"bar"?: (number) }) } | null)"`,
    );

    expect(
      parseSchema(docs, { type: 'object', additionalProperties: true }),
    ).toMatchInlineSnapshot(`"({  } & { [key: string]: unknown; })"`);

    expect(
      parseSchema(docs, { type: 'object', additionalProperties: false }),
    ).toMatchInlineSnapshot(`"({  })"`);

    expect(
      parseSchema(docs, { type: 'object', additionalProperties: undefined }),
    ).toMatchInlineSnapshot(`"({  })"`);
  });
});

describe('contentSchema', () => {
  test('普通响应保留字符串', () => {
    const type = parseSchema(docs, {
      type: 'string',
      contentMediaType: 'application/json',
      contentSchema: {
        type: 'object',
        required: ['text'],
        properties: { text: { type: 'string' } },
      },
    });
    expect(type).toBe('(string)');
  });

  test('SSE 把对象 contentSchema 收成解析后的类型', () => {
    const ctx = createSchemaContext();
    ctx.decodeContentSchema = true;
    const type = parseSchema(
      docs,
      {
        type: 'string',
        contentMediaType: 'application/json',
        contentSchema: {
          type: 'object',
          required: ['text'],
          properties: { text: { type: 'string' } },
        },
      },
      'response',
      ctx,
    );
    expect(type).toBe('({ "text": (string) })');
  });
});

describe('oneOf', () => {
  test('没有type', () => {
    const type = parseSchema(docs, {
      oneOf: [{ type: 'string' }, { type: 'boolean' }, { type: 'integer' }],
    });
    expect(type).toMatchInlineSnapshot(`"(((((string) | (boolean) | (number)))))"`);
  });

  test('discriminator.propertyName 把映射写进对应分支', () => {
    const type = parseSchema(
      {
        ...docs,
        components: {
          schemas: {
            Message: {
              type: 'object',
              required: ['text'],
              properties: { text: { type: 'string' } },
            },
            Done: { type: 'object', properties: { reason: { type: 'string' } } },
          },
        },
      },
      {
        oneOf: [
          { $ref: '#/components/schemas/Message' },
          { $ref: '#/components/schemas/Done' },
        ],
        discriminator: {
          propertyName: 'event',
          mapping: {
            message: '#/components/schemas/Message',
            done: '#/components/schemas/Done',
          },
        },
      },
    );
    expect(type).toContain('& { "event": "message" }');
    expect(type).toContain('& { "event": "done" }');
  });

  test('对象', () => {
    const type = parseSchema(docs, {
      type: 'object',
      oneOf: [
        {
          properties: { foo: { type: 'string' } },
        },
        {
          properties: { bar: { type: 'string' } },
          required: ['bar'],
        },
      ],
    });
    expect(type).toMatchInlineSnapshot(
      `"((((({ "foo"?: (string) }) | ({ "bar": (string) })))))"`,
    );
  });

  test('过滤相同的类型', () => {
    const type = parseSchema(docs, {
      oneOf: [{ type: 'string' }, { type: 'string' }],
    });
    expect(type).toMatchInlineSnapshot(`"(((((string)))))"`);
  });
});

describe('anyOf', () => {
  test('没有type', () => {
    const type = parseSchema(docs, {
      anyOf: [{ type: 'string' }, { type: 'boolean' }, { type: 'integer' }],
    });
    expect(type).toMatchInlineSnapshot(`"(((((string) | (boolean) | (number)))))"`);
  });

  test('对象', () => {
    const type = parseSchema(docs, {
      type: 'object',
      anyOf: [
        {
          properties: { foo: { type: 'string' } },
        },
        {
          properties: { bar: { type: 'string' } },
          required: ['bar'],
        },
      ],
    });
    expect(type).toMatchInlineSnapshot(
      `"((((({ "foo"?: (string) }) | ({ "bar": (string) })))))"`,
    );
  });

  test('过滤相同的类型', () => {
    const type = parseSchema(docs, {
      anyOf: [{ type: 'string' }, { type: 'string' }],
    });
    expect(type).toMatchInlineSnapshot(`"(((((string)))))"`);
  });
});

describe('allOf', () => {
  test('没有type', () => {
    const type = parseSchema(docs, {
      allOf: [{ type: 'string' }, { type: 'boolean' }, { type: 'integer' }],
    });
    expect(type).toMatchInlineSnapshot(`"((((string) & (boolean) & (number))))"`);
  });

  test('对象', () => {
    const type = parseSchema(docs, {
      type: 'object',
      allOf: [
        {
          properties: { foo: { type: 'string' } },
        },
        {
          properties: { bar: { type: 'string' } },
          required: ['bar'],
        },
      ],
    });
    expect(type).toMatchInlineSnapshot(
      `"(((({ "foo"?: (string) }) & ({ "bar": (string) }))))"`,
    );
  });

  test('过滤相同的类型', () => {
    const type = parseSchema(docs, {
      allOf: [{ type: 'string' }, { type: 'string' }],
    });
    expect(type).toMatchInlineSnapshot(`"((((string))))"`);
  });
});

describe('allOf + anyOf + oneOf', () => {
  test('同时生效', () => {
    const type = parseSchema(docs, {
      type: 'object',
      allOf: [
        { properties: { foo: { type: 'string' } }, required: ['foo'] },
        { properties: { bar: { type: 'string' } } },
      ],
      anyOf: [
        { properties: { foo1: { type: 'string' } }, required: ['foo'] },
        { properties: { bar1: { type: 'string' } } },
      ],
      oneOf: [
        { properties: { foo2: { type: 'string' } }, required: ['foo'] },
        { properties: { bar2: { type: 'string' } } },
      ],
    });
    expect(type).toMatchInlineSnapshot(
      `"((((({ "foo2"?: (string) }) | ({ "bar2"?: (string) })) | (({ "foo1"?: (string) }) | ({ "bar1"?: (string) }))) & (({ "foo": (string) }) & ({ "bar"?: (string) }))))"`,
    );
  });

  test('oneOf = anyOf', () => {
    const type = parseSchema(docs, {
      type: 'object',
      allOf: [{ properties: { foo2: { type: 'string' } }, required: ['foo'] }],
      anyOf: [{ properties: { foo: { type: 'string' } }, required: ['foo'] }],
      oneOf: [{ properties: { foo: { type: 'string' } }, required: ['foo'] }],
    });
    expect(type).toMatchInlineSnapshot(
      `"((((({ "foo": (string) }))) & (({ "foo2"?: (string) }))))"`,
    );
  });

  test('oneOf = allOf', () => {
    const type = parseSchema(docs, {
      type: 'object',
      allOf: [{ properties: { foo: { type: 'string' } }, required: ['foo'] }],
      anyOf: [{ properties: { foo2: { type: 'string' } }, required: ['foo'] }],
      oneOf: [{ properties: { foo: { type: 'string' } }, required: ['foo'] }],
    });
    expect(type).toMatchInlineSnapshot(`"((((({ "foo": (string) })))))"`);
  });

  test('anyOf = allOf', () => {
    const type = parseSchema(docs, {
      type: 'object',
      allOf: [{ properties: { foo: { type: 'string' } }, required: ['foo'] }],
      anyOf: [{ properties: { foo: { type: 'string' } }, required: ['foo'] }],
      oneOf: [{ properties: { foo2: { type: 'string' } }, required: ['foo'] }],
    });
    expect(type).toMatchInlineSnapshot(`"((((({ "foo": (string) })))))"`);
  });

  test('oneOf = anyOf = allOf', () => {
    const type = parseSchema(docs, {
      type: 'object',
      allOf: [{ properties: { foo: { type: 'string' } }, required: ['foo'] }],
      anyOf: [{ properties: { foo: { type: 'string' } }, required: ['foo'] }],
      oneOf: [{ properties: { foo: { type: 'string' } }, required: ['foo'] }],
    });
    expect(type).toMatchInlineSnapshot(`"((((({ "foo": (string) })))))"`);
  });
});

describe('nullable', () => {
  test('数字', () => {
    expect(parseSchema(docs, { type: 'number', nullable: true })).toMatchInlineSnapshot(
      `"(number | null)"`,
    );
  });

  test('字符串', () => {
    expect(parseSchema(docs, { type: 'string', nullable: true })).toMatchInlineSnapshot(
      `"(string | null)"`,
    );
  });

  test('布尔', () => {
    expect(parseSchema(docs, { type: 'boolean', nullable: true })).toMatchInlineSnapshot(
      `"(boolean | null)"`,
    );
  });

  test('数组', () => {
    expect(
      parseSchema(docs, { type: 'array', items: { type: 'string' }, nullable: true }),
    ).toMatchInlineSnapshot(`"(((string))[] | null)"`);
  });

  test('数组内', () => {
    expect(
      parseSchema(docs, { type: 'array', items: { type: 'string', nullable: true } }),
    ).toMatchInlineSnapshot(`"(((string | null))[])"`);
  });

  test('对象', () => {
    expect(parseSchema(docs, { type: 'object', nullable: true })).toMatchInlineSnapshot(
      `"({  } | null)"`,
    );
  });

  test('对象内', () => {
    expect(
      parseSchema(docs, {
        type: 'object',
        properties: { foo: { type: 'string', nullable: true } },
      }),
    ).toMatchInlineSnapshot(`"({ "foo"?: (string | null) })"`);
  });

  test('二进制', () => {
    expect(
      parseSchema(docs, { type: 'string', format: 'binary', nullable: true }),
    ).toMatchInlineSnapshot(`"(Blob | null)"`);
  });

  test('枚举', () => {
    expect(
      parseSchema(docs, { enum: ['foo', 'bar', 'baz'], nullable: true }),
    ).toMatchInlineSnapshot(`"("foo" | "bar" | "baz" | null)"`);
  });

  test('oneOf', () => {
    expect(
      parseSchema(docs, {
        oneOf: [{ type: 'number' }, { type: 'string' }],
        nullable: true,
      }),
    ).toMatchInlineSnapshot(`"(((((number) | (string)))) | null)"`);
  });

  test('anyOf', () => {
    expect(
      parseSchema(docs, {
        anyOf: [{ type: 'number' }, { type: 'string' }],
        nullable: true,
      }),
    ).toMatchInlineSnapshot(`"(((((number) | (string)))) | null)"`);
  });

  test('allOf', () => {
    expect(
      parseSchema(docs, {
        allOf: [{ type: 'number' }, { type: 'string' }],
        nullable: true,
      }),
    ).toMatchInlineSnapshot(`"((((number) & (string))) | null)"`);
  });

  test('xxxOf存在不一致的nullable时，需分开处理', () => {
    expect(
      parseSchema(docs, {
        allOf: [{ type: 'number' }, { type: 'string', nullable: true }],
      }),
    ).toMatchInlineSnapshot(`"((((number) & (string | null))))"`);
  });
});

describe('循环 $ref', () => {
  test('自引用收成具名类型，不再展开', () => {
    const document = getBasicDocument();
    document.components = {
      schemas: {
        Node: {
          type: 'object',
          required: ['id'],
          properties: {
            id: { type: 'integer' },
            child: { $ref: '#/components/schemas/Node' },
          },
        },
      },
    };
    const ctx = createSchemaContext();
    expect(
      parseSchema(document, { $ref: '#/components/schemas/Node' }, 'response', ctx),
    ).toBe('NodeResponse');
    expect([...ctx.defs.values()]).toEqual([
      {
        name: 'NodeResponse',
        type: '({ "id": (number);"child"?: NodeResponse })',
      },
    ]);
  });

  test('互相引用只给成环的 schema 起名', () => {
    const document = getBasicDocument();
    document.components = {
      schemas: {
        A: {
          type: 'object',
          properties: { b: { $ref: '#/components/schemas/B' } },
        },
        B: {
          type: 'object',
          properties: { a: { $ref: '#/components/schemas/A' } },
        },
      },
    };
    const ctx = createSchemaContext();
    expect(
      parseSchema(document, { $ref: '#/components/schemas/A' }, 'request', ctx),
    ).toBe('ARequest');
    expect([...ctx.defs.values()]).toEqual([
      {
        name: 'ARequest',
        type: '({ "b"?: ({ "a"?: ARequest }) })',
      },
    ]);
  });
});

test('未知类型', () => {
  const type = parseSchema(docs, {});
  expect(type).toMatchInlineSnapshot(`"unknown"`);
});

describe('readOnly / writeOnly', () => {
  const schema = {
    type: 'object' as const,
    required: ['id', 'name', 'password'],
    properties: {
      id: { type: 'integer' as const, readOnly: true },
      name: { type: 'string' as const },
      password: { type: 'string' as const, writeOnly: true },
      profile: {
        type: 'object' as const,
        required: ['createdAt'],
        properties: {
          createdAt: { type: 'string' as const, readOnly: true },
          bio: { type: 'string' as const },
        },
      },
    },
  };

  test('request 去掉 readOnly，并同步去掉 required', () => {
    expect(parseSchema(docs, schema, 'request')).toMatchInlineSnapshot(
      `"({ "name": (string);"password": (string);"profile"?: ({ "bio"?: (string) }) })"`,
    );
  });

  test('response 去掉 writeOnly，readOnly 字段仍然必填', () => {
    expect(parseSchema(docs, schema, 'response')).toMatchInlineSnapshot(
      `"({ "id": (number);"name": (string);"profile"?: ({ "createdAt": (string);"bio"?: (string) }) })"`,
    );
  });

  test('3.1/3.2 类型数组、const、元组、null', () => {
    expect(parseSchema(docs, { type: ['string', 'null'], format: 'email' })).toBe(
      '(string.Email | null)',
    );
    expect(parseSchema(docs, { type: ['string', 'integer', 'null'] })).toBe(
      '((string) | (number) | null)',
    );
    expect(parseSchema(docs, { const: 'active' })).toBe('("active")');
    expect(parseSchema(docs, { type: 'null' })).toBe('(null)');
    expect(
      parseSchema(docs, {
        type: 'array',
        prefixItems: [{ type: 'string' }, { type: 'integer' }],
      }),
    ).toBe('([(string), (number)])');
    expect(
      parseSchema(docs, {
        type: 'array',
        prefixItems: [{ type: 'string' }],
        items: { type: 'boolean' },
      }),
    ).toBe('([(string), ...((boolean))[]])');
  });

  test('$ref 上的 readOnly 以及与 $ref 同级的 writeOnly', () => {
    const document = getBasicDocument();
    document.components = {
      schemas: {
        Id: { type: 'integer', readOnly: true },
      },
    };
    expect(
      parseSchema(
        document,
        {
          type: 'object',
          required: ['id', 'secret'],
          properties: {
            id: { $ref: '#/components/schemas/Id' },
            secret: { writeOnly: true, allOf: [{ type: 'string' }] },
          },
        },
        'request',
      ),
    ).toBe('({ "secret": ((((string)))) })');
    expect(
      parseSchema(
        document,
        {
          type: 'object',
          required: ['id', 'secret'],
          properties: {
            id: { $ref: '#/components/schemas/Id' },
            secret: { $ref: '#/components/schemas/Id', writeOnly: true },
          },
        },
        'response',
      ),
    ).toBe('({ "id": (number) })');
  });
});
