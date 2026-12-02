import { camelCase, upperFirst } from 'lodash-es';
import type { OasSchema, OasSchemaObject, OpenapiV3Document } from './openapi-document';
import { refToObject } from './ref-to-object';
import { generateComments } from './generate-comments';

/** request：去掉 readOnly；response：去掉 writeOnly */
export type SchemaUsage = 'request' | 'response';

export type SchemaAlias = { name: string; type: string };

/** 一次文档解析内共享，用来把循环 $ref 收成具名类型 */
export type SchemaContext = {
  stack: string[];
  cyclic: Set<string>;
  names: Map<string, string>;
  defs: Map<string, SchemaAlias>;
  /**
   * 3.1/3.2：SSE 的字符串字段若带 `contentMediaType: application/json`，
   * 类型改用 `contentSchema`。运行时会解析对象、数组和 null。
   */
  decodeContentSchema?: boolean;
};

export const createSchemaContext = (): SchemaContext => ({
  stack: [],
  cyclic: new Set(),
  names: new Map(),
  defs: new Map(),
});

const refKey = (ref: string, usage?: SchemaUsage) => `${usage ?? ''}\0${ref}`;

const refTypeName = (ref: string, usage: SchemaUsage | undefined, ctx: SchemaContext) => {
  const key = refKey(ref, usage);
  const existing = ctx.names.get(key);
  if (existing) return existing;

  const segment = decodeURIComponent(ref.split('/').filter(Boolean).pop() || 'Schema');
  const base = upperFirst(camelCase(segment)) || 'Schema';
  const preferred =
    usage === 'request'
      ? `${base}Request`
      : usage === 'response'
        ? `${base}Response`
        : base;
  const used = new Set(ctx.names.values());
  let name = preferred;
  let index = 2;
  while (used.has(name)) name = `${preferred}${index++}`;
  ctx.names.set(key, name);
  return name;
};

const isSchemaObject = (schema: OasSchema): schema is OasSchemaObject =>
  !!schema && typeof schema === 'object';

const schemaFlag = (
  raw: OasSchema,
  resolved: OasSchema,
  flag: 'readOnly' | 'writeOnly',
) => {
  if (isSchemaObject(raw) && raw[flag] !== undefined) return !!raw[flag];
  if (isSchemaObject(resolved)) return !!resolved[flag];
  return false;
};

const omitProperty = (raw: OasSchema, resolved: OasSchema, usage?: SchemaUsage) => {
  if (usage === 'request' && schemaFlag(raw, resolved, 'readOnly')) return true;
  if (usage === 'response' && schemaFlag(raw, resolved, 'writeOnly')) return true;
  return false;
};

const typeNames = (schema: OasSchemaObject) => {
  const { type } = schema;
  if (typeof type === 'string') return [type];
  if (Array.isArray(type))
    return type.filter((item): item is string => typeof item === 'string');
  return [];
};

/** 3.0 的 nullable，以及 3.1/3.2 写在 type 里的 null，都表示可以是 null */
const isNullable = (schema: OasSchemaObject) =>
  schema.nullable === true || typeNames(schema).includes('null');

/** 运行时会把 SSE data 里的对象、数组、null 解析出来，这些 contentSchema 才能换成解析后的类型 */
const runtimeDecodedSchema = (docs: OpenapiV3Document, schema: OasSchema): boolean => {
  const resolved = refToObject(docs, schema);
  if (!isSchemaObject(resolved)) return false;
  const branches = [
    ...(resolved.oneOf ?? []),
    ...(resolved.anyOf ?? []),
    ...(resolved.allOf ?? []),
  ];
  if (branches.length) return branches.every((item) => runtimeDecodedSchema(docs, item));
  const names = typeNames(resolved);
  if (!names.length) return !!resolved.properties;
  return names.every((name) => name === 'object' || name === 'array' || name === 'null');
};

/** 3.1/3.2 contentMediaType + contentSchema */
const decodedContentSchema = (
  docs: OpenapiV3Document,
  schema: OasSchemaObject,
  ctx: SchemaContext,
): OasSchema | undefined => {
  if (!ctx.decodeContentSchema) return;
  const mediaType = schema.contentMediaType;
  const contentSchema = schema.contentSchema;
  if (
    typeof mediaType !== 'string' ||
    contentSchema == null ||
    typeof contentSchema === 'boolean'
  ) {
    return;
  }
  const media = mediaType.split(';')[0]?.trim().toLowerCase();
  if (media !== 'application/json' && !media?.endsWith('+json')) return;
  if (!runtimeDecodedSchema(docs, contentSchema as OasSchema)) return;
  return contentSchema as OasSchema;
};

const literal = (value: unknown) => {
  if (
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean' ||
    value === null
  ) {
    return JSON.stringify(value);
  }
  return 'unknown';
};

export const parseSchema = (
  docs: OpenapiV3Document,
  schema: OasSchema,
  usage?: SchemaUsage,
  ctx: SchemaContext = createSchemaContext(),
): string => {
  if (typeof schema === 'boolean') return schema ? 'unknown' : 'never';
  if (schema.$ref) return parseRef(docs, schema.$ref, usage, ctx);
  return parseSchemaValue(docs, schema, usage, ctx);
};

const parseRef = (
  docs: OpenapiV3Document,
  ref: string,
  usage: SchemaUsage | undefined,
  ctx: SchemaContext,
) => {
  const key = refKey(ref, usage);
  const name = refTypeName(ref, usage, ctx);
  if (ctx.stack.includes(key)) {
    ctx.cyclic.add(key);
    return name;
  }
  if (ctx.defs.has(key)) return name;

  ctx.stack.push(key);
  const rendered = parseSchema(docs, refToObject(docs, { $ref: ref }), usage, ctx);
  ctx.stack.pop();
  if (ctx.cyclic.has(key)) {
    ctx.defs.set(key, { name, type: rendered });
    return name;
  }
  return rendered;
};

const parseSchemaValue = (
  docs: OpenapiV3Document,
  schema: OasSchemaObject,
  usage: SchemaUsage | undefined,
  ctx: SchemaContext,
): string => {
  const { ofType, nullable } = parseOf(docs, schema, usage, ctx);
  if (ofType) return `(${ofType}${nullable})`;

  // 3.1/3.2 const
  if (schema.const !== undefined) {
    const text = literal(schema.const);
    const suffix = isNullable(schema) && text !== 'null' ? ' | null' : '';
    return `(${text}${suffix})`;
  }

  const nullableSuffix = isNullable(schema) ? ' | null' : '';
  if (schema.enum?.length) {
    return `(${schema.enum.map((item) => (typeof item === 'number' || typeof item === 'boolean' ? item : `"${item}"`)).join(' | ')}${nullableSuffix})`;
  }

  const names = typeNames(schema).filter((name) => name !== 'null');
  // 3.1/3.2 type 数组
  if (names.length > 1) {
    const parts = [
      ...new Set(names.map((name) => renderTyped(docs, schema, name, '', usage, ctx))),
    ];
    return `(${parts.join(' | ')}${nullableSuffix})`;
  }
  if (names.length === 1) {
    return renderTyped(docs, schema, names[0]!, nullableSuffix, usage, ctx);
  }
  // 3.1/3.2 单独的 null
  if (typeNames(schema).includes('null')) return '(null)';
  return 'unknown';
};

const renderTyped = (
  docs: OpenapiV3Document,
  schema: OasSchemaObject,
  type: string,
  nullable: string,
  usage: SchemaUsage | undefined,
  ctx: SchemaContext,
): string => {
  switch (type) {
    case 'boolean':
      return `(boolean${nullable})`;
    case 'integer':
    case 'number':
      if (schema.format === 'int64') {
        // bigint 在传输过程中会转为字符串
        return `(string.BigInt${nullable})`;
      }
      return `(number${nullable})`;
    case 'string': {
      const decoded = decodedContentSchema(docs, schema, ctx);
      if (decoded) {
        const inner = parseSchema(docs, decoded, usage, ctx);
        return nullable ? `(${inner}${nullable})` : inner;
      }
      switch (schema.format) {
        case 'binary':
          return `(Blob${nullable})`;
        case 'date':
          return `(string.Date${nullable})`;
        case 'date-time':
          return `(string.DateTime${nullable})`;
        case 'time':
          return `(string.Time${nullable})`;
        case 'email':
          return `(string.Email${nullable})`;
        case 'uri':
          return `(string.Uri${nullable})`;
        case 'ipv4':
          return `(string.IPv4${nullable})`;
        case 'ipv6':
          return `(string.IPv6${nullable})`;
        default:
          return `(string${nullable})`;
      }
    }
    case 'array':
      return renderArray(docs, schema, nullable, usage, ctx);
    case 'object':
      return renderObject(docs, schema, nullable, usage, ctx);
    default:
      return 'unknown';
  }
};

const renderArray = (
  docs: OpenapiV3Document,
  schema: OasSchemaObject,
  nullable: string,
  usage: SchemaUsage | undefined,
  ctx: SchemaContext,
) => {
  // 3.1/3.2 prefixItems
  if (schema.prefixItems?.length) {
    const head = schema.prefixItems.map((item) => parseSchema(docs, item, usage, ctx));
    if (schema.items && schema.items !== true) {
      return `([${head.join(', ')}, ...(${parseSchema(docs, schema.items, usage, ctx)})[]]${nullable})`;
    }
    if (schema.items === true) {
      return `([${head.join(', ')}, ...unknown[]]${nullable})`;
    }
    return `([${head.join(', ')}]${nullable})`;
  }

  const items = schema.items == null || schema.items === true ? {} : schema.items;
  return `((${parseSchema(docs, items, usage, ctx)})[]${nullable})`;
};

const renderObject = (
  docs: OpenapiV3Document,
  schema: OasSchemaObject,
  nullable: string,
  usage: SchemaUsage | undefined,
  ctx: SchemaContext,
) => {
  const visibleProperties = Object.entries(schema.properties || {}).filter(
    ([, propSchema]) => {
      if (propSchema == null || typeof propSchema === 'boolean') return true;
      return !omitProperty(propSchema, refToObject(docs, propSchema), usage);
    },
  );
  const requiredProperties = (schema.required || []).filter((key) =>
    visibleProperties.some(([name]) => name === key),
  );
  const properties = visibleProperties.map(([key, propSchema]) => {
    if (propSchema == null) return `"${key}"?: unknown`;
    if (typeof propSchema === 'boolean') {
      return `"${key}"${requiredProperties.includes(key) ? '' : '?'}: ${propSchema ? 'unknown' : 'never'}`;
    }
    const schemaObj = refToObject(docs, propSchema);
    const comment = isSchemaObject(schemaObj) ? generateComments(schemaObj) : '';
    return `${comment}"${key}"${requiredProperties.includes(key) ? '' : '?'}: ${parseSchema(docs, propSchema, usage, ctx)}`;
  });

  let additionalType = '';
  if (schema.additionalProperties === true) {
    additionalType = `{ [key: string]: unknown; }`;
  } else if (typeof schema.additionalProperties === 'object') {
    additionalType = `{ [key: string]: ${parseSchema(docs, schema.additionalProperties, usage, ctx)} }`;
  }
  if (additionalType) additionalType = ' & ' + additionalType;

  return `({ ${properties.join(';')} }${additionalType}${nullable})`;
};

const parseOf = (
  docs: OpenapiV3Document,
  schema: OasSchemaObject,
  usage: SchemaUsage | undefined,
  ctx: SchemaContext,
): { nullable: string; ofType: string } => {
  if (!schema.oneOf?.length && !schema.anyOf?.length && !schema.allOf?.length) {
    return {
      nullable: schema.nullable ? ' | null' : '',
      ofType: '',
    };
  }

  const { oneOf = [], anyOf = [], allOf = [], nullable = false, ...rest } = schema;
  const oneTypes = new Set<string>();
  const anyTypes = new Set<string>();
  const allTypes = new Set<string>();

  const nullableSet = new Set<boolean>(
    oneOf
      .concat(anyOf)
      .concat(allOf)
      .map((item) => {
        const resolved = refToObject(docs, item);
        if (resolved && typeof resolved === 'object' && resolved.nullable !== undefined) {
          return resolved.nullable;
        }
        return nullable;
      }),
  );
  const additionalMergeOpts = nullableSet.size > 1 ? { nullable } : {};

  const parseBranch = (item: OasSchema) => {
    if (isSchemaObject(item) && item.$ref) return parseSchema(docs, item, usage, ctx);
    const resolved = refToObject(docs, item);
    if (!isSchemaObject(resolved)) return parseSchema(docs, resolved, usage, ctx);
    return parseSchema(
      docs,
      { ...rest, ...additionalMergeOpts, ...resolved },
      usage,
      ctx,
    );
  };

  const discriminatorLiteral = (item: OasSchema) => {
    const discriminator = schema.discriminator;
    if (!discriminator || typeof discriminator !== 'object') return;
    const { propertyName, mapping } = discriminator;
    if (typeof propertyName !== 'string' || !propertyName) return;
    if (!mapping || typeof mapping !== 'object' || Array.isArray(mapping)) return;
    if (!isSchemaObject(item) || !item.$ref) return;
    const keys = Object.entries(mapping).filter(([, target]) => target === item.$ref);
    if (!keys.length) return;
    const values = keys.map(([key]) => JSON.stringify(key)).join(' | ');
    return `{ ${JSON.stringify(propertyName)}: ${values} }`;
  };

  const withDiscriminator = (item: OasSchema, parsed: string) => {
    const literal = discriminatorLiteral(item);
    return literal ? `(${parsed} & ${literal})` : parsed;
  };

  for (const one of oneOf) oneTypes.add(withDiscriminator(one, parseBranch(one)));
  for (const any of anyOf) anyTypes.add(parseBranch(any));
  for (const all of allOf) allTypes.add(parseBranch(all));

  let oneType = oneTypes.size ? `(${[...oneTypes].join(' | ')})` : '';
  let anyType = anyTypes.size ? `(${[...anyTypes].join(' | ')})` : '';
  let allType = allTypes.size ? `(${[...allTypes].join(' & ')})` : '';

  if (oneType && oneType === anyType) anyType = '';
  if (oneType && oneType === allType) {
    allType = '';
    anyType = '';
  } else if (anyType && anyType === allType) {
    allType = '';
    oneType = '';
  }

  let unionType = [oneType, anyType].filter(Boolean).join(' | ');
  if (unionType) unionType = `(${unionType})`;

  let finalType = [unionType, allType].filter(Boolean).join(' & ');
  if (finalType) finalType = `(${finalType})`;

  return {
    nullable: nullableSet.size === 1 && [...nullableSet][0] === true ? ' | null' : '',
    ofType: finalType,
  };
};
