import type { OpenAPIV3 } from 'openapi-types';
import { refToObject } from './ref-to-object';
import { generateComments } from './generate-comments';

/** request：去掉 readOnly；response：去掉 writeOnly */
export type SchemaUsage = 'request' | 'response';

const schemaFlag = (
  raw: OpenAPIV3.SchemaObject | OpenAPIV3.ReferenceObject,
  resolved: OpenAPIV3.SchemaObject,
  flag: 'readOnly' | 'writeOnly',
) => {
  if (flag in raw && (raw as OpenAPIV3.SchemaObject)[flag] !== undefined) {
    return !!(raw as OpenAPIV3.SchemaObject)[flag];
  }
  return !!resolved[flag];
};

const omitProperty = (
  raw: OpenAPIV3.SchemaObject | OpenAPIV3.ReferenceObject,
  resolved: OpenAPIV3.SchemaObject,
  usage?: SchemaUsage,
) => {
  if (usage === 'request' && schemaFlag(raw, resolved, 'readOnly')) return true;
  if (usage === 'response' && schemaFlag(raw, resolved, 'writeOnly')) return true;
  return false;
};

export const parseSchema = (
  docs: OpenAPIV3.Document,
  schema: OpenAPIV3.SchemaObject | OpenAPIV3.ReferenceObject,
  usage?: SchemaUsage,
): string => {
  const parsed = refToObject(docs, schema);
  const { ofType, nullable } = parseOf(docs, parsed, usage);

  if (ofType) return `(${ofType}${nullable})`;

  if (parsed.enum?.length) {
    return `(${parsed.enum.map((item) => (typeof item === 'number' || typeof item === 'boolean' ? item : `"${item}"`)).join(' | ')}${nullable})`;
  }

  switch (parsed.type) {
    case 'boolean':
      return `(boolean${nullable})`;
    case 'integer':
    case 'number':
      if (parsed.format === 'int64') {
        // bigint 在传输过程中会转为字符串
        return `(string.BigInt${nullable})`;
      }
      return `(number${nullable})`;
    case 'string':
      switch (parsed.format) {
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

    case 'array':
      return `((${parseSchema(docs, parsed.items, usage)})[]${nullable})`;
    case 'object': {
      const visibleProperties = Object.entries(parsed.properties || {}).filter(
        ([, propSchema]) => {
          return !omitProperty(propSchema, refToObject(docs, propSchema), usage);
        },
      );
      const requiredProperties = (parsed.required || []).filter((key) =>
        visibleProperties.some(([name]) => name === key),
      );
      const properties = visibleProperties.map(([key, propSchema]) => {
        const schemaObj = refToObject(docs, propSchema);
        return `${generateComments(schemaObj)}"${key}"${requiredProperties.includes(key) ? '' : '?'}: ${parseSchema(docs, schemaObj, usage)}`;
      });

      let additionalType: string = '';
      if (parsed.additionalProperties === true) {
        additionalType = `{ [key: string]: unknown; }`;
      } else if (typeof parsed.additionalProperties === 'object') {
        additionalType = `{ [key: string]: ${parseSchema(docs, refToObject(docs, parsed.additionalProperties), usage)} }`;
      }
      if (additionalType) {
        additionalType = ' & ' + additionalType;
      }

      return `({ ${properties.join(';')} }${additionalType}${nullable})`;
    }
    default:
      return 'unknown';
  }
};

const parseOf = (
  docs: OpenAPIV3.Document,
  schema: OpenAPIV3.SchemaObject,
  usage?: SchemaUsage,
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
        const { nullable: itemNullable } = refToObject(docs, item);
        if (itemNullable !== undefined) return itemNullable;
        return nullable;
      }),
  );
  const additionalMergeOpts = nullableSet.size > 1 ? { nullable } : {};

  for (const one of oneOf) {
    oneTypes.add(
      parseSchema(
        docs,
        { ...rest, ...additionalMergeOpts, ...refToObject(docs, one) },
        usage,
      ),
    );
  }

  for (const any of anyOf) {
    anyTypes.add(
      parseSchema(
        docs,
        { ...rest, ...additionalMergeOpts, ...refToObject(docs, any) },
        usage,
      ),
    );
  }

  for (const all of allOf) {
    allTypes.add(
      parseSchema(
        docs,
        { ...rest, ...additionalMergeOpts, ...refToObject(docs, all) },
        usage,
      ),
    );
  }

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
