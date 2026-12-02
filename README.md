# foca-openapi

根据 OpenAPI 文档生成带类型的请求客户端，支持 **OpenAPI 3.0、3.1、3.2**。

[![npm peer typescript version](https://img.shields.io/npm/dependency-version/foca-openapi/peer/typescript?logo=typescript)](https://github.com/microsoft/TypeScript)
[![GitHub Workflow Status (branch)](https://img.shields.io/github/actions/workflow/status/foca-js/foca-openapi/test.yml?branch=main&label=test&logo=vitest)](https://github.com/foca-js/foca-openapi/actions)
[![Codecov](https://img.shields.io/codecov/c/github/foca-js/foca-openapi?logo=codecov)](https://codecov.io/gh/foca-js/foca-openapi)
[![npm](https://img.shields.io/npm/v/foca-openapi?logo=npm)](https://www.npmjs.com/package/foca-openapi)
[![npm](https://img.shields.io/npm/dt/foca-openapi?logo=codeforces)](https://www.npmjs.com/package/foca-openapi)
[![npm bundle size (version)](https://img.shields.io/bundlephobia/minzip/foca-openapi?label=bundle+size&cacheSeconds=3600&logo=esbuild)](https://bundlephobia.com/package/foca-openapi@latest)
[![License](https://img.shields.io/github/license/foca-js/foca-openapi?logo=open-source-initiative)](https://github.com/foca-js/foca-openapi/blob/main/LICENSE)

# 安装

```bash
pnpm add foca-openapi
```

# 使用

## 1. 创建配置文件

在项目根目录添加 `openapi.config.ts`：

```typescript
import { defineConfig } from 'foca-openapi';

export default defineConfig({
  // 本地路径或远程地址，支持 JSON、YAML
  url: 'http://domain.com/openapi.json',
});
```

## 2. 生成客户端

```bash
npx openapi
```

命令会读取 OpenAPI 文档并生成类型化客户端，默认写到 `src/openapi`。

## 3. 创建实例

选一个适配器创建客户端，再导出给业务代码使用：

```typescript
// ./src/openapi/index.ts
import { OpenapiClient } from './openapi';
import { fetchAdapter } from 'foca-openapi/adapters/fetch';

const adapter = fetchAdapter({ baseURL: 'http://api.com' });
export const client = new OpenapiClient(adapter);

export { OpenapiClient };
```

# 适配器

```typescript
import { fetchAdapter } from 'foca-openapi/adapters/fetch';
```

内置适配器：

- axios
- fetch
- taro
- uniapp

现有适配器不够用时，可以实现自己的适配器，也可以提 issue。

# SSE

响应的媒体类型是 `text/event-stream` 时，生成的方法返回 `SseStream`：既能 `for await`，也能 `on(事件名, 回调)`。每一项的类型来自 `itemSchema`。`oneOf` 配上 `discriminator.propertyName: event` 后，`data` 会按事件名收窄。`data` 若是 JSON，结构写在 `contentSchema` 里。

```typescript
const events = await client.get('/chat');

events.on('message', (data) => {
  data.text;
});

for await (const event of events) {
  if (event.event === 'message') {
    event.data.text;
  }
}
```

帧上没写 `event:` 时，按 SSE 约定事件名是 `message`，这里也会填进 `event.event`。`data` 若以 `{`、`[` 开头或等于 `null`，会按 JSON 解析，否则保留字符串。流结束会触发 `close`，失败会触发 `error`。客户端不会自动重连。

fetch 在浏览器和 Node 都能用。axios 在 Node 可直接用，浏览器里需改用 fetch 适配器。Taro / uni-app 仅支持能分块返回的端（如微信小程序）；读不到流时，这次调用会失败。

# 多份文档

一个项目要接入多份 OpenAPI 文档时，把配置写成数组。每份文档都要有唯一的 `projectName`：

```typescript
// openapi.config.ts
import { defineConfig } from 'foca-openapi';

export default defineConfig([
  {
    url: 'http://domain.com/openapi_1.json',
    projectName: 'foo',
  },
  {
    url: 'http://domain.com/openapi_2.json',
    projectName: 'bar',
  },
]);
```

生成后会得到两个类：

```typescript
// ./src/openapi/index.ts
import { OpenapiClientFoo } from './foo';
import { OpenapiClientBar } from './bar';

export const fooClient = new OpenapiClientFoo(adapter1);
export const barClient = new OpenapiClientBar(adapter2);

export { OpenapiClientFoo, OpenapiClientBar };
```

# 命令行

## 按环境切换文档

开发和生产可以使用不同的服务地址。执行时传入 `--env`：

```bash
npx openapi --env development
npx openapi --env production
```

配置写成函数，就能按环境返回不同文档：

```typescript
import { defineConfig } from 'foca-openapi';

export default defineConfig((env) => {
  return {
    url:
      env === 'production'
        ? 'https://api.com/openapi.json'
        : 'http://localhost:3000/openapi.json',
  };
});
```

未传 `--env` 时，使用 `NODE_ENV`，再没有则按 `development` 处理。

## 静默输出

不需要终端进度时加上 `--silent`：

```bash
npx openapi --silent
```

## 指定配置文件

默认读取 `openapi.config.ts`。换文件时使用 `--config`：

```bash
npx openapi --config my-custom.config.ts
```

# 配置项

### url

类型：`string`

OpenAPI 文档的本地路径或远程地址，支持 JSON 和 YAML。

### outputFile

类型：`string`

生成文件的输出路径。

- 未设置 `projectName` 时，默认 `./src/openapi/openapi.ts`
- 设置了 `projectName` 时，默认 `./src/openapi/${projectName}.ts`

### includeUriPrefix

类型：`string | string[] | RegExp | RegExp[]`

只保留匹配这些路径前缀的接口。

### includeTag

类型：`string | string[]`

只保留带这些标签的接口。

### projectName

类型：`string`

项目名称。配置多份文档时必填，且彼此不能重复。名称为 `demo` 时，生成的类是 `OpenapiClientDemo`。

### classMode

类型：`'rest' | 'rpc' | 'rpc-group'`  
默认值：`'rest'`

客户端的生成方式。

| 模式      | 说明                                                                                                                                                             | 适合的情况                             |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| rest      | 按 HTTP 方法生成 `get`、`post`、`put`、`patch`、`delete`。OpenAPI 3.2 还会固定生成 `query`，路径作为第一个参数。<br>示例：[rest-mode.js](./openapi/rest-mode.js) | 生成代码更少，调用处不写出具体路径     |
| rpc       | 每个接口生成一个方法，方法名由方法和路径拼出。<br>示例：[rpc-mode.js](./openapi/rpc-mode.js)                                                                     | 每个接口自带注释，方法平铺、便于查找   |
| rpc-group | 在 rpc 的基础上，按 tag 把方法分到不同分组。<br>示例：[rpc-group-mode.js](./openapi/rpc-group-mode.js)                                                           | 每个接口自带注释，分组方式接近在线文档 |

```typescript
const client = new OpenapiClient();

// rest
await client.get('/users/{id}', opts);
// rpc
await client.getUsersById(opts);
// rpc-group
await client.user.getUsersById(opts);
```

接口没有 tag 时，`rpc-group` 会把它放进 `default` 分组。OpenAPI 3.2 的 `query` 在没有 `QUERY` 操作时仍然会生成，只是没有可调用的路径。

### rpcName

类型：`'method+uri' | 'operationId'`  
默认值：`'method+uri'`

`rpc` 和 `rpc-group` 的方法名规则。

下面这份文档：

```json
{
  "paths": {
    "/some/client/users": {
      "get": {
        "operationId": "List_users",
        "parameters": [],
        "summary": "Users"
      }
    }
  }
}
```

- `method+uri` 生成 `client.getSomeClientUsers()`
- `operationId` 生成 `client.listUsers()`

接口没有 `operationId` 时，仍按 `method+uri` 命名。

### looseInputNumber

类型：`boolean`  
默认值：`false`

开启后，`query` 和 `params` 里的 `number` 会放宽成 `number | string`。请求发出前这些值都会拼进 URL，所以运行时行为不变。

```typescript
// http://host:port/users/1?tag=234
client.getUsersById({ params: { id: 1 }, query: { tag: 234 } });
client.getUsersById({ params: { id: '1' }, query: { tag: '234' } });
```

### onDocumentLoaded

类型：`(docs: Document) => Document | void`

文档加载完成、开始生成之前调用。可以直接改传入的文档，也可以返回一份新文档。
