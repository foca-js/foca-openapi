import { methods, type Methods } from './adapter';
import { snakeCase } from 'lodash-es';
import { parseParameters } from './parse-parameters';
import { parseRequestBody } from './parse-request-body';
import { parseResponse } from './parse-response';
import { createSchemaContext, type SchemaAlias } from './parse-schema';
import type { OpenapiClientConfig } from '../define-config';
import type { OpenapiV3Document } from './openapi-document';

export type Metas = Record<
  Methods,
  {
    key: string;
    uri: string;
    method: Methods;
    operationId?: string;
    contentTypes: string[];
    query: { optional: boolean; types: [string] | [] };
    params: { optional: boolean; types: [string] | [] };
    header?: { optional: boolean; types: [string] | [] };
    body: { optional: boolean; types: string[] };
    response: { types: string[] };
    responseTypes: string[];
    description?: string;
    deprecated?: boolean;
    tags: string[];
  }[]
> & {
  /** 循环 $ref 收成的具名类型 */
  schemas?: SchemaAlias[];
};

export const documentToMeta = (
  docs: OpenapiV3Document,
  rpcName: OpenapiClientConfig['rpcName'],
  looseInputNumber?: boolean,
) => {
  const metas: Metas = {
    get: [],
    post: [],
    put: [],
    patch: [],
    delete: [],
    query: [],
  };
  const ctx = createSchemaContext();

  Object.entries(docs.paths).forEach(([uri, pathItem]) => {
    methods.forEach((method) => {
      if (!pathItem || !pathItem[method]) return;
      const methodItem = pathItem[method]!;
      metas[method].push({
        uri,
        method,
        key: snakeCase(
          rpcName === 'operationId' && methodItem.operationId
            ? methodItem.operationId
            : `${method}_${uri.replaceAll(/{(.+?)}/g, '_by_$1')}`,
        ),
        query: parseParameters(
          docs,
          pathItem,
          methodItem,
          'query',
          looseInputNumber,
          ctx,
        ),
        params: parseParameters(
          docs,
          pathItem,
          methodItem,
          'path',
          looseInputNumber,
          ctx,
        ),
        header: parseParameters(
          docs,
          pathItem,
          methodItem,
          'header',
          looseInputNumber,
          ctx,
        ),
        ...parseRequestBody(docs, methodItem, ctx),
        ...parseResponse(docs, methodItem, ctx),
        deprecated: methodItem.deprecated,
        description: methodItem.description,
        tags: methodItem.tags && methodItem.tags.length ? methodItem.tags : ['default'],
      });
    });
  });

  metas.schemas = [...ctx.defs.values()];
  return metas;
};
