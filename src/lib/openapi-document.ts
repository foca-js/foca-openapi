import type { OpenAPIV3_2 } from '@scalar/openapi-types';

export type OasSchemaObject = {
  $ref?: string;
  /** 取值为数组时是 3.1/3.2 */
  type?: string | readonly string[];
  format?: string;
  /** 3.0 */
  nullable?: boolean;
  /** 3.1/3.2 */
  const?: unknown;
  enum?: readonly unknown[];
  description?: string;
  readOnly?: boolean;
  writeOnly?: boolean;
  deprecated?: boolean;
  items?: OasSchema;
  /** 3.1/3.2 */
  prefixItems?: readonly OasSchema[];
  properties?: Record<string, OasSchema | undefined>;
  required?: readonly string[];
  additionalProperties?: boolean | OasSchema;
  oneOf?: readonly OasSchema[];
  anyOf?: readonly OasSchema[];
  allOf?: readonly OasSchema[];
  discriminator?: OpenAPIV3_2.DiscriminatorObject;
  /** 3.1/3.2，字符串内容的媒体类型 */
  contentMediaType?: string;
  /** 3.1/3.2，字符串内容解码后的结构 */
  contentSchema?: OasSchema;
  /** default、minimum、example 等不参与生成的关键字 */
  [keyword: string]: unknown;
};

/** 3.1/3.2 允许布尔 schema：true 表示任意值，false 表示不可满足 */
export type OasSchema = OasSchemaObject | boolean;

export type OasMediaType = {
  schema?: OasSchema;
  /** 3.2，顺序媒体类型（SSE、JSONL）每一项的结构 */
  itemSchema?: OasSchema;
  [keyword: string]: unknown;
};

export type OasParameter = {
  $ref?: string;
  name?: string;
  /** `querystring` 为 3.2，表示整段 query */
  in?: string;
  description?: string;
  required?: boolean;
  deprecated?: boolean;
  schema?: OasSchema;
  content?: Record<string, OasMediaType | undefined>;
  [keyword: string]: unknown;
};

export type OasRequestBody = {
  $ref?: string;
  description?: string;
  required?: boolean;
  content?: Record<string, OasMediaType | undefined>;
  [keyword: string]: unknown;
};

export type OasResponse = {
  $ref?: string;
  description?: string;
  content?: Record<string, OasMediaType | undefined>;
  [keyword: string]: unknown;
};

export type OasOperation = {
  operationId?: string;
  summary?: string;
  description?: string;
  deprecated?: boolean;
  tags?: string[];
  parameters?: readonly OasParameter[];
  requestBody?: OasRequestBody;
  responses?: Record<string, OasResponse | undefined>;
  [keyword: string]: unknown;
};

export type OasPathItem = {
  $ref?: string;
  summary?: string;
  description?: string;
  parameters?: readonly OasParameter[];
  get?: OasOperation;
  post?: OasOperation;
  put?: OasOperation;
  patch?: OasOperation;
  delete?: OasOperation;
  /** 3.2 QUERY */
  query?: OasOperation;
  [keyword: string]: unknown;
};

export type OpenapiV3Document = {
  openapi?: string;
  info?: unknown;
  paths: Record<string, OasPathItem | undefined>;
  components?: {
    schemas?: Record<string, OasSchema | undefined>;
    parameters?: Record<string, OasParameter | undefined>;
    requestBodies?: Record<string, OasRequestBody | undefined>;
    responses?: Record<string, OasResponse | undefined>;
    [key: string]: unknown;
  };
  [key: string]: unknown;
};

export const mediaSchema = (media: OasMediaType | undefined): OasSchema | undefined =>
  media?.itemSchema ?? media?.schema;

export const withPaths = (docs: object): OpenapiV3Document => {
  const source = docs as { paths?: OpenapiV3Document['paths'] };
  return {
    ...source,
    paths: source.paths ?? {},
  } as OpenapiV3Document;
};
