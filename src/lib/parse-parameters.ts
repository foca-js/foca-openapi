import { refToObject } from './ref-to-object';
import { generateComments } from './generate-comments';
import { parseSchema, type SchemaContext } from './parse-schema';
import {
  mediaSchema,
  type OasOperation,
  type OasParameter,
  type OasPathItem,
  type OasSchema,
  type OpenapiV3Document,
} from './openapi-document';

export const parseParameters = (
  docs: OpenapiV3Document,
  pathItem: OasPathItem,
  methodItem: OasOperation,
  key: string,
  looseInputNumber?: boolean,
  ctx?: SchemaContext,
): { optional: boolean; types: [string] | [] } => {
  const parameters = (methodItem.parameters || [])
    .concat(pathItem.parameters || [])
    .map((parameter) => refToObject(docs, parameter))
    .filter(
      (parameter) =>
        parameter.in === key || (key === 'query' && parameter.in === 'querystring'),
    );

  const named = parameters.filter((parameter) => parameter.in !== 'querystring');
  const whole = parameters.filter((parameter) => parameter.in === 'querystring');
  const namedFields = named
    .map((parameter) => renderNamedParameter(docs, parameter, ctx))
    .filter(Boolean);
  const wholeTypes = whole
    .map((parameter) => renderQuerystring(docs, parameter, ctx))
    .filter(Boolean);

  let combined = '';
  if (namedFields.length && wholeTypes.length) {
    combined = `{ ${namedFields.join(';\n')} } & ${wholeTypes.join(' & ')}`;
  } else if (wholeTypes.length) {
    combined = wholeTypes.join(' & ');
  } else if (namedFields.length) {
    combined = `{ ${namedFields.join(';\n')} }`;
  }

  if (looseInputNumber && combined) {
    combined = combined
      .replaceAll('(number)', '(number | string.Number)')
      .replaceAll('(number | null)', '(number | string.Number | null)');
  }

  return {
    optional: parameters.every((parameter) => !parameter.required),
    types: combined ? [combined] : [],
  };
};

const renderNamedParameter = (
  docs: OpenapiV3Document,
  parameter: OasParameter,
  ctx?: SchemaContext,
) => {
  const schema = parameterSchema(parameter);
  if (!schema) return '';
  const rawName = parameter.name ?? '';
  const name = /^[A-Za-z_$][\w$]*$/.test(rawName) ? rawName : JSON.stringify(rawName);
  return `${generateComments(parameter)}${name}${parameter.required ? '' : '?'}: ${parseSchema(docs, schema, 'request', ctx)}
      `;
};

/** 3.2 querystring 描述整段 query，name 不参与序列化，schema 本身就是 query 类型 */
const renderQuerystring = (
  docs: OpenapiV3Document,
  parameter: OasParameter,
  ctx?: SchemaContext,
) => {
  const schema = parameterSchema(parameter);
  if (!schema) return '';
  return `${generateComments(parameter)}${parseSchema(docs, schema, 'request', ctx)}`;
};

/** schema 与 content 互斥；只有 content 时取 schema。3.2 有 itemSchema 时优先用它 */
const parameterSchema = (parameter: OasParameter): OasSchema | undefined => {
  if (parameter.schema) return parameter.schema;
  const media = Object.values(parameter.content || {}).find(
    (item) => item && (item.schema || item.itemSchema),
  );
  return mediaSchema(media);
};
