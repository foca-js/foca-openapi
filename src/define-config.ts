import type { OpenapiV3Document } from './lib/openapi-document';

export interface OpenapiClientConfig {
  /**
   * openapi本地或者远程文件，支持格式：`yaml | json`
   */
  url: string;
  /**
   * 过滤指定路由前缀的接口
   */
  includeUriPrefix?: string | RegExp | (string | RegExp)[];
  /**
   * 过滤指定标签
   */
  includeTag?: string | string[];
  /**
   * 路径参数替换规则。默认：`{*}`
   *
   * - /users/{id}
   * - /users/{id}/posts
   */
  paramsFormat?: string;
  /**
   * 项目名称，提供多个openapi路径时必须填写。
   * 比如项目名为`demo`，则导出的类为`OpenapiClientDemo`
   */
  projectName?: string;
  /**
   * 类的生成方式。默认值：`rest`
   * - `rest`       生成 **get|post|put|patch|delete**。OpenAPI 3.2 再固定生成 **query**，没有 QUERY 操作时路径表为空。uri 作为第一个参数传入。
   * - `rpc`        把 method+uri 拼接成一个方法。
   * - `rpc-group`  在rpc模式的基础上，根据tags把方法归类到不同的分组中。如果没有提供tags，则默认合并到`default`分组
   *
   * ```typescript
   * const client = new OpenapiClient();
   *
   * // rest模式
   * await client.get('/users/{id}', opts);
   * // rpc模式
   * await client.getUsersById(opts);
   * // rpc-group模式
   * await client.user.getUsersById(opts);
   * ```
   */
  classMode?: 'rest' | 'rpc' | 'rpc-group';
  /**
   * 指定在rpc(-group)模式下方法名的生成规则。默认：`method+uri`
   *
   * 假设有这么一段openapi文档：
   * ```json
   * {
   *   "paths": {
   *     "/some/client/users": {
   *       "get": {
   *         "operationId": "List_users",
   *         "parameters": [],
   *         "summary": "Users"
   *       }
   *     }
   *   }
   * }
   * ```
   * 1. 如果以 `method+uri` 的形式生成，则效果为：`openapi.getSomeClientUsers()`
   * 2. 如果以 `operationId` 的形式生成，则效果为：`openapi.listUsers()`
   *
   * 注意：如果operationId字段不存在，则仍以`method+uri`的规则生成
   */
  rpcName?: 'method+uri' | 'operationId';
  /**
   * 加载完openapi文档后的事件，允许直接对文档进行修改
   */
  onDocumentLoaded?: (doc: OpenapiV3Document) => OpenapiV3Document | void;
  /**
   * 输出文件路径。
   *
   * - 如果没有配置项目名，默认值：`./src/openapi/openapi.ts`
   * - 如果配置了项目名，默认值：`./src/openapi/${projectName}.ts`
   */
  outputFile?: string;
  /**
   * 开启后，`query`和`params`对象的属性类型中，`number`会被解析为`number | string`。默认值：`false`
   *
   * 不管是否开启都不会对请求造成影响，因为最终都会拼接到请求链接上变成一段完整的uri。
   *
   * ```typescript
   * // http://host:port/users/1?tag=234
   * openapi.getUsersById({ params: { id: 1 }, query: { tag: 234 } });
   * openapi.getUsersById({ params: { id: '1' }, query: { tag: '234' } });
   * ```
   */
  looseInputNumber?: boolean;
}

export type DefineConfigOptions =
  | OpenapiClientConfig
  | OpenapiClientConfig[]
  | ((
      env: string,
    ) =>
      | OpenapiClientConfig
      | OpenapiClientConfig[]
      | Promise<OpenapiClientConfig | OpenapiClientConfig[]>);

export const defineConfig = (options: DefineConfigOptions) => {
  return options;
};
