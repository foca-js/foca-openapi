import { parseSchema, type SchemaContext } from './parse-schema';
import { refToObject } from './ref-to-object';
import {
  mediaSchema,
  type OasOperation,
  type OasResponse,
  type OpenapiV3Document,
} from './openapi-document';

export const parseResponse = (
  docs: OpenapiV3Document,
  methodItem: OasOperation,
  ctx?: SchemaContext,
) => {
  const response = refToObject(docs, methodItem.responses || {});
  const filteredResponse = Object.entries(response)
    .filter(([code]) => code.startsWith('2') || code === 'default')
    .map(([, schema]) => refToObject(docs, schema))
    .filter((item): item is OasResponse => !!item && typeof item === 'object');

  const contentTypes = filteredResponse
    .flatMap((item) => Object.keys(item.content || {}))
    .filter((item) => item !== '*/*');
  const types = filteredResponse
    .flatMap((item) => Object.values(item.content || {}))
    .map((item) => mediaSchema(item))
    .filter((schema) => !!schema)
    .map((schema) => parseSchema(docs, schema, 'response', ctx));

  return {
    responseTypes: [...new Set(contentTypes)],
    response: { types },
  };
};
