import type { OpenapiClientAdapter, Methods, RequestBody } from './lib/adapter';
import { utils } from './utils';

export namespace string {
  /**
   * '12345'
   */
  export type Number = string;
  export type BigInt = string;
  /**
   * 2020-02-12T07:20:50.52Z
   */
  export type DateTime = string;
  /**
   * 2020-02-12
   */
  export type Date = string;
  /**
   * 07:20:50.52Z
   */
  export type Time = string;
  /**
   * example@gmail.com
   */
  export type Email = string;
  /**
   * https://example.com/foo/bar
   */
  export type Uri = string;
  /**
   * 127.0.0.1
   */
  export type IPv4 = string;
  /**
   * 2001:0DB8:0000:0023:0008:0800:200C:417A
   */
  export type IPv6 = string;
}

export namespace BaseOpenapiClient {
  export interface UserInputOpts<T extends object = object> {
    headers?: Record<string, unknown>;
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
    requestBodyType?: 'multipart/form-data' | 'application/json' | (string & {});
    /**
     * 响应类型
     */
    responseType?: 'json' | 'text' | 'sse';
    /**
     * 请求之前动态修改配置
     */
    onBeforeRequest?: (options: T) => T | void;
  }

  export interface FullOpts<T extends object = object> extends UserInputOpts<T> {
    params?: Record<string, any>;
    query?: Record<string, any>;
    /** OpenAPI `in: header` 参数，会合并进实际请求头 */
    header?: Record<string, any>;
    body?: RequestBody;
  }

  export type Prettify<T> = {
    [K in keyof T]: T[K] extends object ? Prettify<T[K]> : T[K];
  } & {};
}

const normalizeHeader = (header?: Record<string, any>) => {
  if (!header) return;
  return Object.fromEntries(
    Object.entries(header)
      .filter(([, value]) => value != null)
      .map(([key, value]) => [
        key,
        typeof value === 'string'
          ? value
          : typeof value === 'object'
            ? JSON.stringify(value)
            : String(value),
      ]),
  );
};

export abstract class BaseOpenapiClient<T extends object = object> {
  constructor(private readonly adapter: OpenapiClientAdapter<T>) {}

  protected replaceURI(uri: string, params?: Record<string, any>) {
    if (!params) return uri;
    Object.entries(params).forEach(([key, value]) => {
      uri = uri.replace(new RegExp(`{${key}}`), value);
    });
    return uri;
  }

  protected request(
    uri: string,
    method: Methods,
    opts: BaseOpenapiClient.FullOpts<T> = {},
  ) {
    const contentTypes = this.pickContentTypes(uri, method);
    const requestBodyType = opts.requestBodyType || contentTypes[0] || 'application/json';
    const responseType = opts.responseType || contentTypes[1] || 'json';
    const { header, headers: userHeaders, ...rest } = opts;
    const headers: Record<string, any> = {
      ...normalizeHeader(header),
      ...userHeaders,
    };
    if (
      !Object.hasOwn(headers, 'Content-Type') &&
      !Object.hasOwn(headers, 'content-type')
    ) {
      headers['Content-Type'] = requestBodyType;
    }

    const formattedUri = this.replaceURI(uri, opts.params);

    return this.adapter.request(
      {
        uri: formattedUri,
        method,
        ...rest,
        requestBodyType,
        responseType,
        headers,
      },
      utils,
    );
  }

  protected pickContentTypes(
    _uri: string,
    _method: string,
  ): [
    BaseOpenapiClient.UserInputOpts['requestBodyType'],
    BaseOpenapiClient.UserInputOpts['responseType'],
  ] {
    return [void 0, void 0];
  }
}
