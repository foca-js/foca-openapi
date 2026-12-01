import type { OpenAPIV3 } from 'openapi-types';
import { parseSchema, type SchemaContext } from './parse-schema';
import { refToObject } from './ref-to-object';

export const parseRequestBody = (
  docs: OpenAPIV3.Document,
  methodItem: OpenAPIV3.OperationObject,
  ctx?: SchemaContext,
) => {
  const requestBody = refToObject(
    docs,
    methodItem.requestBody || ({ content: {} } satisfies OpenAPIV3.RequestBodyObject),
  );
  const contentTypes = Object.keys(requestBody.content).filter(
    (item) => !!requestBody.content[item]!.schema,
  );
  const types = contentTypes.map((contentType) => {
    const { schema } = requestBody.content[contentType]!;
    return parseSchema(docs, schema!, 'request', ctx);
  });
  return {
    contentTypes: contentTypes.filter((item) => item !== '*/*'),
    body: {
      types,
      // OpenAPI 3.0：requestBody.required 默认 false
      optional: contentTypes.length === 0 || requestBody.required !== true,
    },
  };
};
