import type { OpenAPIV3 } from 'openapi-types';
import { refToObject } from './ref-to-object';
import { generateComments } from './generate-comments';
import { parseSchema, type SchemaContext } from './parse-schema';

export const parseParameters = (
  docs: OpenAPIV3.Document,
  pathItem: OpenAPIV3.PathItemObject,
  methodItem: OpenAPIV3.OperationObject,
  key: string,
  looseInputNumber?: boolean,
  ctx?: SchemaContext,
): { optional: boolean; types: [string] | [] } => {
  const parameters = (methodItem.parameters || [])
    .concat(pathItem.parameters || [])
    .map((parameter) => refToObject(docs, parameter))
    .filter((parameter) => parameter.in === key);

  const types = parameters
    .map((parameter) => {
      const schema = parameterSchema(parameter);
      if (!schema) return '';
      return `${generateComments(parameter)}${parameter.name}${parameter.required ? '' : '?'}: ${parseSchema(docs, schema, 'request', ctx)}
      `;
    })
    .filter(Boolean)
    .map((type) => {
      if (!looseInputNumber) return type;
      return type
        .replaceAll('(number)', '(number | string.Number)')
        .replaceAll('(number | null)', '(number | string.Number | null)');
    });

  return {
    optional: parameters.every((parameter) => !parameter.required),
    types: types.length ? [`{ ${types.join(';\n')} }`] : [],
  };
};

/** schema 与 content 互斥；只有 content 时取其中的 schema（规范要求仅一个 media type） */
const parameterSchema = (parameter: OpenAPIV3.ParameterObject) => {
  if (parameter.schema) return parameter.schema;
  return Object.values(parameter.content || {}).find((item) => item.schema)?.schema;
};
