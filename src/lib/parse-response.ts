import type { OpenAPIV3 } from 'openapi-types';
import { parseSchema, type SchemaContext } from './parse-schema';
import { refToObject } from './ref-to-object';

export const parseResponse = (
  docs: OpenAPIV3.Document,
  methodItem: OpenAPIV3.OperationObject,
  ctx?: SchemaContext,
) => {
  const response = refToObject(docs, methodItem.responses || {});
  const filteredResponse = Object.entries(response)
    .filter(([code]) => code.startsWith('2') || code === 'default')
    .map(([_, schema]) => refToObject(docs, schema));

  const contentTypes = filteredResponse
    .flatMap((item) => Object.keys(item.content || {}))
    .filter((item) => item !== '*/*');
  const types = filteredResponse
    .flatMap((item) => Object.values(item.content || {}))
    .map((item) => item.schema)
    .filter((schema) => !!schema)
    .map((schema) => parseSchema(docs, schema, 'response', ctx));

  return {
    responseTypes: [...new Set(contentTypes)],
    response: { types },
  };
};
