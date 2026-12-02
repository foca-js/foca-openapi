import { parseSchema, type SchemaContext } from './parse-schema';
import { refToObject } from './ref-to-object';
import {
  mediaSchema,
  type OasOperation,
  type OpenapiV3Document,
} from './openapi-document';

export const parseRequestBody = (
  docs: OpenapiV3Document,
  methodItem: OasOperation,
  ctx?: SchemaContext,
) => {
  const requestBody = refToObject(docs, methodItem.requestBody || { content: {} });
  const content = requestBody.content ?? {};
  const contentTypes = Object.keys(content).filter(
    (item) => !!mediaSchema(content[item]),
  );
  const types = contentTypes.map((contentType) => {
    const schema = mediaSchema(content[contentType]);
    return parseSchema(docs, schema!, 'request', ctx);
  });
  return {
    contentTypes: contentTypes.filter((item) => item !== '*/*'),
    body: {
      types,
      // requestBody.required 默认 false
      optional: contentTypes.length === 0 || requestBody.required !== true,
    },
  };
};
