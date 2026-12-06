import { createSchemaContext, parseSchema, type SchemaContext } from './parse-schema';
import { refToObject } from './ref-to-object';
import { hasEventStream } from './sse';
import {
  mediaSchema,
  type OasOperation,
  type OasResponse,
  type OasSchema,
  type OpenapiV3Document,
} from './openapi-document';

export const parseResponse = (
  docs: OpenapiV3Document,
  methodItem: OasOperation,
  ctx?: SchemaContext,
) => {
  const response = refToObject(docs, methodItem.responses || {});
  const entries = Object.entries(response);
  const successEntries = entries.filter(([code]) => code.startsWith('2'));
  // 有 2xx 时丢弃 default（通常表示错误）；仅无 2xx 时才回退用 default
  const selectedEntries = successEntries.length
    ? successEntries
    : entries.filter(([code]) => code === 'default');
  const filteredResponse = selectedEntries
    .map(([, schema]) => refToObject(docs, schema))
    .filter((item): item is OasResponse => !!item && typeof item === 'object');

  const contentTypes = filteredResponse
    .flatMap((item) => Object.keys(item.content || {}))
    .filter((item) => item !== '*/*');
  const types = filteredResponse.flatMap((item) =>
    Object.entries(item.content || {}).flatMap(([contentType, media]) => {
      const schema = mediaSchema(media);
      if (!schema) return [];
      return [parseResponseSchema(docs, schema, contentType, ctx)];
    }),
  );

  return {
    responseTypes: [...new Set(contentTypes)],
    response: { types },
  };
};

const parseResponseSchema = (
  docs: OpenapiV3Document,
  schema: OasSchema,
  contentType: string,
  ctx?: SchemaContext,
) => {
  if (!hasEventStream([contentType])) return parseSchema(docs, schema, 'response', ctx);
  const owned = ctx ?? createSchemaContext();
  const previous = owned.decodeContentSchema;
  owned.decodeContentSchema = true;
  try {
    return parseSchema(docs, schema, 'response', owned);
  } finally {
    owned.decodeContentSchema = previous;
  }
};
