import type { OpenapiV3Document } from '../../src/lib/openapi-document';

/**
 * 覆盖 OpenAPI 3.0 全类型、组合与刁钻场景的完整文档 fixture。
 * 用于 generateTemplate 快照回归。
 */
export const openapi30CompleteDocument = {
  openapi: '3.0.3',
  info: {
    title: 'OpenAPI 3.0 Complete Fixture',
    version: '1.0.0',
    description: '覆盖所有基础类型、组合关键字与边缘场景',
  },
  tags: [
    { name: 'primitives', description: '基础类型' },
    { name: 'combinators', description: 'oneOf/anyOf/allOf' },
    { name: 'content', description: '多种 Content-Type' },
    { name: 'refs', description: '$ref 引用' },
    { name: 'edge', description: '刁钻/边缘场景' },
  ],
  components: {
    schemas: {
      Error: {
        type: 'object',
        required: ['code', 'message'],
        properties: {
          code: { type: 'integer' },
          message: { type: 'string' },
          details: { type: 'object', additionalProperties: true, nullable: true },
        },
      },
      User: {
        type: 'object',
        required: ['id', 'name', 'role'],
        properties: {
          id: {
            type: 'integer',
            format: 'int64',
            description: '雪花 ID',
            readOnly: true,
          },
          name: { type: 'string', description: '用户名' },
          email: { type: 'string', format: 'email', nullable: true },
          role: { type: 'string', enum: ['admin', 'member', 'guest'] },
          status: {
            type: 'integer',
            enum: [0, 1, 2],
            description: '0=禁用 1=正常 2=冻结',
          },
          flags: {
            description: '混合枚举',
            enum: ['on', 'off', 1, 0, true, false],
          },
          createdAt: { type: 'string', format: 'date-time' },
          birthday: { type: 'string', format: 'date', nullable: true },
          loginTime: { type: 'string', format: 'time' },
          homepage: { type: 'string', format: 'uri', nullable: true },
          ipv4: { type: 'string', format: 'ipv4' },
          ipv6: { type: 'string', format: 'ipv6', nullable: true },
          avatar: { type: 'string', format: 'binary', nullable: true },
          score: { type: 'number' },
          level: { type: 'integer' },
          active: { type: 'boolean' },
          tags: { type: 'array', items: { type: 'string' } },
          meta: {
            type: 'object',
            additionalProperties: { type: 'string' },
          },
          password: {
            type: 'string',
            writeOnly: true,
            deprecated: true,
            description: '即将删除，请勿使用',
          },
        },
      },
      Address: {
        type: 'object',
        required: ['city'],
        properties: {
          city: { type: 'string' },
          street: { type: 'string', nullable: true },
          zip: { type: 'string' },
        },
      },
      PetDog: {
        type: 'object',
        required: ['kind', 'barkVolume'],
        properties: {
          kind: { type: 'string', enum: ['dog'] },
          barkVolume: { type: 'integer' },
        },
      },
      PetCat: {
        type: 'object',
        required: ['kind', 'lives'],
        properties: {
          kind: { type: 'string', enum: ['cat'] },
          lives: { type: 'integer' },
        },
      },
      Named: {
        type: 'object',
        required: ['name'],
        properties: {
          name: { type: 'string' },
        },
      },
      Timestamped: {
        type: 'object',
        required: ['createdAt'],
        properties: {
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time', nullable: true },
        },
      },
      DeepNested: {
        type: 'object',
        properties: {
          level1: {
            type: 'object',
            properties: {
              level2: {
                type: 'array',
                items: {
                  type: 'object',
                  required: ['id'],
                  properties: {
                    id: { type: 'integer' },
                    name: { type: 'string', nullable: true },
                    children: {
                      type: 'array',
                      nullable: true,
                      items: {
                        type: 'object',
                        required: ['id'],
                        properties: {
                          id: { type: 'integer' },
                          leaf: { type: 'boolean' },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
      DictString: {
        type: 'object',
        additionalProperties: { type: 'string' },
      },
      DictUnknown: {
        type: 'object',
        additionalProperties: true,
      },
      DictClosed: {
        type: 'object',
        properties: {
          only: { type: 'boolean' },
        },
        additionalProperties: false,
      },
      EmptyObject: {
        type: 'object',
      },
      UnknownSchema: {},
      NullableOneOf: {
        oneOf: [{ type: 'string' }, { type: 'integer' }],
        nullable: true,
      },
      MixedNullableOf: {
        allOf: [
          { type: 'object', properties: { a: { type: 'string' } }, required: ['a'] },
          {
            type: 'object',
            properties: { b: { type: 'number', nullable: true } },
          },
        ],
      },
      SpecialKeys: {
        type: 'object',
        properties: {
          '123foo': { type: 'string' },
          'foo-bar': { type: 'number' },
          'foo.bar': { type: 'boolean' },
          'foo bar': { type: 'string', nullable: true },
        },
        required: ['foo-bar'],
      },
      CommentTrap: {
        type: 'object',
        properties: {
          note: {
            type: 'string',
            description: '含结束符 */ 以及多行\n第二行',
          },
        },
      },
      TreeNode: {
        type: 'object',
        required: ['id'],
        properties: {
          id: { type: 'integer' },
          children: {
            type: 'array',
            nullable: true,
            items: { $ref: '#/components/schemas/TreeNode' },
          },
        },
      },
    },
    parameters: {
      PageQuery: {
        name: 'page',
        in: 'query',
        schema: { type: 'integer', minimum: 1, default: 1 },
      },
      LimitQuery: {
        name: 'limit',
        in: 'query',
        description: '每页数量',
        schema: { type: 'integer', maximum: 100, default: 20 },
      },
      IdPath: {
        name: 'id',
        in: 'path',
        required: true,
        schema: { type: 'integer', format: 'int64' },
      },
      KeywordQuery: {
        name: 'q',
        in: 'query',
        required: true,
        schema: { type: 'string' },
      },
    },
    requestBodies: {
      CreateUserBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['name', 'role'],
              properties: {
                name: { type: 'string' },
                role: { type: 'string', enum: ['admin', 'member', 'guest'] },
                email: { type: 'string', format: 'email' },
                tags: { type: 'array', items: { type: 'string' } },
              },
            },
          },
        },
      },
      UploadBody: {
        required: true,
        content: {
          'multipart/form-data': {
            schema: {
              type: 'object',
              required: ['file'],
              properties: {
                file: { type: 'string', format: 'binary' },
                name: { type: 'string' },
              },
            },
          },
        },
      },
    },
    responses: {
      NotFound: {
        description: '资源不存在',
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/Error' },
          },
        },
      },
      UserResponse: {
        description: '用户详情',
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/User' },
          },
        },
      },
    },
  },
  paths: {
    // ---------- 基础类型全集 ----------
    '/primitives/all': {
      get: {
        tags: ['primitives'],
        operationId: 'get_all_primitives',
        summary: '返回包含全部基础类型的对象',
        parameters: [
          { $ref: '#/components/parameters/PageQuery' },
          { $ref: '#/components/parameters/LimitQuery' },
          {
            name: 'active',
            in: 'query',
            schema: { type: 'boolean' },
          },
          {
            name: 'score',
            in: 'query',
            schema: { type: 'number', nullable: true },
          },
          {
            name: 'kind',
            in: 'query',
            required: true,
            schema: { type: 'string', enum: ['a', 'b', 'c'] },
          },
          {
            name: 'filter',
            in: 'query',
            required: true,
            description: '仅 content、无 schema',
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
        ],
        responses: {
          '200': {
            description: 'ok',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/User' },
              },
            },
          },
          '404': { $ref: '#/components/responses/NotFound' },
        },
      },
      post: {
        tags: ['primitives'],
        operationId: 'create_primitive_payload',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['bool', 'int', 'num', 'str', 'arr', 'obj'],
                properties: {
                  bool: { type: 'boolean' },
                  boolNull: { type: 'boolean', nullable: true },
                  int: { type: 'integer' },
                  int64: { type: 'integer', format: 'int64' },
                  num: { type: 'number' },
                  numNull: { type: 'number', nullable: true },
                  str: { type: 'string' },
                  email: { type: 'string', format: 'email' },
                  uri: { type: 'string', format: 'uri' },
                  date: { type: 'string', format: 'date' },
                  dateTime: { type: 'string', format: 'date-time' },
                  time: { type: 'string', format: 'time' },
                  ipv4: { type: 'string', format: 'ipv4' },
                  ipv6: { type: 'string', format: 'ipv6' },
                  binary: { type: 'string', format: 'binary' },
                  enumMixed: { enum: ['x', 1, true, false] },
                  arr: {
                    type: 'array',
                    items: {
                      type: 'array',
                      items: { type: 'string', nullable: true },
                    },
                  },
                  arrNull: {
                    type: 'array',
                    nullable: true,
                    items: { type: 'integer' },
                  },
                  obj: {
                    type: 'object',
                    required: ['id'],
                    properties: {
                      id: { type: 'integer' },
                      label: { type: 'string', nullable: true },
                    },
                  },
                  empty: { $ref: '#/components/schemas/EmptyObject' },
                  unknown: { $ref: '#/components/schemas/UnknownSchema' },
                  dict: { $ref: '#/components/schemas/DictString' },
                  free: { $ref: '#/components/schemas/DictUnknown' },
                  closed: { $ref: '#/components/schemas/DictClosed' },
                  special: { $ref: '#/components/schemas/SpecialKeys' },
                },
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'created',
            content: {
              'application/json': {
                schema: { type: 'object', properties: { ok: { type: 'boolean' } } },
              },
            },
          },
        },
      },
    },

    // ---------- 路径参数 + path 级 parameters ----------
    '/users/{id}': {
      parameters: [{ $ref: '#/components/parameters/IdPath' }],
      get: {
        tags: ['refs'],
        description: '获取用户，含 path 级参数引用',
        responses: {
          '200': { $ref: '#/components/responses/UserResponse' },
          '404': { $ref: '#/components/responses/NotFound' },
        },
      },
      patch: {
        tags: ['refs'],
        description: '部分更新用户（requestBody.required 缺省 → body 可选）',
        parameters: [
          {
            name: 'dryRun',
            in: 'query',
            schema: { type: 'boolean', default: false },
          },
        ],
        requestBody: {
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  name: { type: 'string' },
                  email: { type: 'string', format: 'email', nullable: true },
                  address: { $ref: '#/components/schemas/Address' },
                },
              },
            },
          },
        },
        responses: {
          '200': { $ref: '#/components/responses/UserResponse' },
          '404': { $ref: '#/components/responses/NotFound' },
        },
      },
      delete: {
        tags: ['refs'],
        responses: {
          '204': { description: '删除成功' },
          '404': { $ref: '#/components/responses/NotFound' },
        },
      },
    },

    '/users/{userId}/posts/{postId}': {
      get: {
        tags: ['edge'],
        operationId: 'get_nested_resource',
        parameters: [
          {
            name: 'userId',
            in: 'path',
            required: true,
            schema: { type: 'integer' },
          },
          {
            name: 'postId',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
          { $ref: '#/components/parameters/KeywordQuery' },
          {
            name: 'include',
            in: 'query',
            schema: {
              type: 'array',
              items: { type: 'string', enum: ['author', 'comments', 'likes'] },
            },
          },
        ],
        responses: {
          '200': {
            description: '',
            content: {
              'application/json': {
                schema: {
                  allOf: [
                    { $ref: '#/components/schemas/Named' },
                    { $ref: '#/components/schemas/Timestamped' },
                    {
                      type: 'object',
                      properties: {
                        body: { type: 'string' },
                        authorId: { type: 'integer', format: 'int64' },
                      },
                      required: ['body'],
                    },
                  ],
                },
              },
            },
          },
        },
      },
    },

    // ---------- oneOf / anyOf / allOf ----------
    '/combinators/one-of': {
      post: {
        tags: ['combinators'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                oneOf: [
                  { $ref: '#/components/schemas/PetDog' },
                  { $ref: '#/components/schemas/PetCat' },
                ],
              },
            },
          },
        },
        responses: {
          '200': {
            description: '',
            content: {
              'application/json': {
                schema: {
                  oneOf: [{ type: 'string' }, { type: 'boolean' }, { type: 'integer' }],
                },
              },
            },
          },
        },
      },
    },
    '/combinators/any-of': {
      post: {
        tags: ['combinators'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                anyOf: [
                  { type: 'object', properties: { foo: { type: 'string' } } },
                  {
                    type: 'object',
                    properties: { bar: { type: 'string' } },
                    required: ['bar'],
                  },
                ],
              },
            },
          },
        },
        responses: {
          '200': {
            description: '',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/NullableOneOf' },
              },
            },
          },
        },
      },
    },
    '/combinators/all-of': {
      post: {
        tags: ['combinators'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                allOf: [
                  { $ref: '#/components/schemas/Named' },
                  { $ref: '#/components/schemas/Timestamped' },
                ],
              },
            },
          },
        },
        responses: {
          '200': {
            description: '',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/MixedNullableOf' },
              },
            },
          },
        },
      },
    },
    '/combinators/mixed': {
      put: {
        tags: ['combinators'],
        description: '同时含 oneOf + anyOf + allOf',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                allOf: [
                  { properties: { foo: { type: 'string' } }, required: ['foo'] },
                  { properties: { bar: { type: 'string' } } },
                ],
                anyOf: [
                  { properties: { foo1: { type: 'string' } } },
                  { properties: { bar1: { type: 'string' } } },
                ],
                oneOf: [
                  { properties: { foo2: { type: 'string' } } },
                  { properties: { bar2: { type: 'string' } } },
                ],
              },
            },
          },
        },
        responses: {
          '200': {
            description: '',
            content: {
              'application/json': {
                schema: { type: 'object' },
              },
            },
          },
        },
      },
    },

    // ---------- 多种 Content-Type ----------
    '/content/upload': {
      post: {
        tags: ['content'],
        requestBody: { $ref: '#/components/requestBodies/UploadBody' },
        responses: {
          '201': {
            description: '',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['url'],
                  properties: { url: { type: 'string', format: 'uri' } },
                },
              },
            },
          },
        },
      },
    },
    '/content/form': {
      post: {
        tags: ['content'],
        requestBody: {
          required: true,
          content: {
            'application/x-www-form-urlencoded': {
              schema: {
                type: 'object',
                required: ['username'],
                properties: {
                  username: { type: 'string' },
                  remember: { type: 'boolean' },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: '',
            content: {
              'text/plain': {
                schema: { type: 'string' },
              },
            },
          },
        },
      },
    },
    '/content/multi-body': {
      post: {
        tags: ['content'],
        description: '同一请求体多种 content-type → body 联合类型',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: { json: { type: 'string' } },
                required: ['json'],
              },
            },
            'text/plain': {
              schema: { type: 'string' },
            },
            'multipart/form-data': {
              schema: {
                type: 'object',
                properties: {
                  file: { type: 'string', format: 'binary' },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: '',
            content: {
              'application/json': {
                schema: { type: 'object', properties: { ok: { type: 'boolean' } } },
              },
              'text/html': {
                schema: { type: 'string' },
              },
            },
          },
        },
      },
    },
    '/content/create-user': {
      post: {
        tags: ['content', 'refs'],
        requestBody: { $ref: '#/components/requestBodies/CreateUserBody' },
        responses: {
          '201': { $ref: '#/components/responses/UserResponse' },
        },
      },
    },

    // ---------- 刁钻/边缘场景 ----------
    '/edge/deep': {
      get: {
        tags: ['edge'],
        responses: {
          '200': {
            description: '',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/DeepNested' },
              },
            },
          },
          'default': {
            description: '默认响应',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
        },
      },
    },
    '/edge/comments': {
      get: {
        tags: ['edge'],
        deprecated: true,
        description: '已弃用接口，注释含 */ 陷阱',
        responses: {
          '200': {
            description: '',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/CommentTrap' },
              },
            },
          },
        },
      },
    },
    '/edge/no-content': {
      get: {
        tags: ['edge'],
        description: '无响应体',
        responses: {
          '204': { description: 'no content' },
        },
      },
    },
    '/edge/optional-all': {
      get: {
        tags: ['edge'],
        description: 'query/params/body 全部可选（无参数）',
        responses: {
          '200': {
            description: '',
            content: {
              'application/json': {
                schema: { type: 'array', items: { type: 'string' } },
              },
            },
          },
        },
      },
    },
    '/edge/required-query': {
      get: {
        tags: ['edge'],
        parameters: [{ $ref: '#/components/parameters/KeywordQuery' }],
        responses: {
          '200': {
            description: '',
            content: {
              'application/json': {
                schema: { type: 'boolean' },
              },
            },
          },
        },
      },
    },
    '/edge/star-content': {
      post: {
        tags: ['edge'],
        description: 'required 缺省的多 content-type body，应可选',
        requestBody: {
          content: {
            '*/*': {
              schema: { type: 'string' },
            },
            'application/json': {
              schema: { type: 'object', properties: { data: { type: 'string' } } },
            },
          },
        },
        responses: {
          '200': {
            description: '',
            content: {
              '*/*': { schema: { type: 'string' } },
              'application/json': {
                schema: { type: 'object', properties: { data: { type: 'string' } } },
              },
            },
          },
        },
      },
    },
    '/edge/duplicate-oneof': {
      post: {
        tags: ['edge', 'combinators'],
        description: 'oneOf 中相同类型应去重',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                oneOf: [{ type: 'string' }, { type: 'string' }],
              },
            },
          },
        },
        responses: {
          '200': {
            description: '',
            content: {
              'application/json': {
                schema: {
                  anyOf: [{ type: 'integer' }, { type: 'integer' }],
                },
              },
            },
          },
        },
      },
    },
    '/edge/read-write': {
      post: {
        tags: ['edge'],
        description: '同一 schema：请求去掉 readOnly，响应去掉 writeOnly',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/User' },
            },
          },
        },
        responses: {
          '200': {
            description: '',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/User' },
              },
            },
          },
        },
      },
    },
    '/edge/tree': {
      get: {
        tags: ['edge'],
        description: '循环 $ref，生成具名类型',
        responses: {
          '200': {
            description: '',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/TreeNode' },
              },
            },
          },
        },
      },
    },
    '/edge/header': {
      get: {
        tags: ['edge'],
        description: 'header 参数',
        parameters: [
          {
            name: 'X-Request-Id',
            in: 'header',
            required: true,
            description: '请求追踪',
            schema: { type: 'string' },
          },
          {
            name: 'X-User-Id',
            in: 'header',
            schema: { type: 'integer', format: 'int64' },
          },
        ],
        responses: {
          '204': { description: 'ok' },
        },
      },
    },
    '/edge/empty-path': {
      get: {
        tags: ['edge'],
        operationId: 'root_health',
        responses: {
          '200': {
            description: 'health',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['status'],
                  properties: {
                    status: { type: 'string', enum: ['ok', 'degraded'] },
                  },
                },
              },
            },
          },
        },
      },
    },
  },
} as OpenapiV3Document;
