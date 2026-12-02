import type { utils } from '../utils';

export const methods = <const>[
  'get',
  'post',
  'put',
  'patch',
  'delete',
  'query', // 3.2
];

export type Methods = (typeof methods)[number];

/**
 * 请求体：JSON 值（对象、数组、字符串、数字、布尔、null）、FormData、二进制文件
 */
export type RequestBody =
  | Record<string, any>
  | RequestBody[]
  | FormData
  | Blob
  | string
  | number
  | boolean
  | null;

export interface OpenapiClientAdapter<T extends object = object> {
  request(
    opts: {
      /**
       * 路由
       */
      uri: string;
      /**
       * 请求方法
       */
      method: Methods;
      /**
       * 路径参数
       */
      params?: Record<string, any>;
      /**
       * 查询字符串
       */
      query?: Record<string, any>;
      /**
       * 请求实体
       */
      body?: RequestBody;
      /**
       * 超时时间。单位：`ms`
       */
      timeout?: number;
      /**
       * 携带cookie
       */
      credentials?: boolean | 'same-origin' | 'include' | 'omit';
      /**
       * 请求实体类型
       */
      requestBodyType: 'multipart/form-data' | 'application/json' | (string & {});
      /**
       * 响应类型
       */
      responseType: 'json' | 'text' | 'sse';
      /**
       * 请求报文
       */
      headers: Record<string, any>;
      /**
       * 请求之前动态修改配置
       */
      onBeforeRequest?: (options: T) => T | void;
    },
    helper: typeof utils,
  ): Promise<any>;
}
