import {
  type BaseOpenapiClient,
  type SseStream,
  type string as OpenapiString,
} from 'foca-openapi';
import type { OpenapiClientComplete as Rest30 } from '../fixtures/snapshots/openapi-3.0-complete.rest';
import type { OpenapiClientComplete as Rpc30 } from '../fixtures/snapshots/openapi-3.0-complete.rpc';
import type { OpenapiClientComplete as Group30 } from '../fixtures/snapshots/openapi-3.0-complete.rpc-group';
import type { OpenapiClientComplete as Loose30 } from '../fixtures/snapshots/openapi-3.0-complete.loose-number';
import type { OpenapiClientComplete as Rest31 } from '../fixtures/snapshots/openapi-3.1-complete.rest';
import type { OpenapiClientComplete as Rpc31 } from '../fixtures/snapshots/openapi-3.1-complete.rpc';
import type { OpenapiClientComplete as Group31 } from '../fixtures/snapshots/openapi-3.1-complete.rpc-group';
import type { OpenapiClientComplete as Rest32 } from '../fixtures/snapshots/openapi-3.2-complete.rest';
import type { OpenapiClientComplete as Rpc32 } from '../fixtures/snapshots/openapi-3.2-complete.rpc';
import type { OpenapiClientComplete as Group32 } from '../fixtures/snapshots/openapi-3.2-complete.rpc-group';

type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;

type Assert<T extends true> = T;

/** 路径表上的对象字段会经过 Prettify，和直接引用命名空间别名不是同一种写法 */
type AsGenerated<T> = T extends object ? BaseOpenapiClient.Prettify<T> : T;

const exact =
  <Expected>() =>
  <Actual>(_actual: Actual): Equal<Actual, Expected> =>
    true as never;

declare const rest30: Rest30;
declare const rpc30: Rpc30;
declare const group30: Group30;
declare const loose30: Loose30;
declare const rest31: Rest31;
declare const rpc31: Rpc31;
declare const group31: Group31;
declare const rest32: Rest32;
declare const rpc32: Rpc32;
declare const group32: Group32;

/** 每个生成客户端的每个操作：返回值和请求字段都要等于命名空间类型 */
export async function generatedClientTypes() {
  // openapi-3.0-complete.rest.ts
  exact<AsGenerated<Rest30.GetPrimitivesAllResponse>>()(
    await rest30.get('/primitives/all', null as never),
  ) satisfies true;
  exact<AsGenerated<Rest30.GetPrimitivesAllQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.get<'/primitives/all'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.get<'/primitives/all'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest30.GetUsersByIdResponse>>()(
    await rest30.get('/users/{id}', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.get<'/users/{id}'>>[1]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Rest30.GetUsersByIdParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.get<'/users/{id}'>>[1]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.get<'/users/{id}'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest30.GetUsersByUserIdPostsByPostIdResponse>>()(
    await rest30.get('/users/{userId}/posts/{postId}', null as never),
  ) satisfies true;
  exact<AsGenerated<Rest30.GetUsersByUserIdPostsByPostIdQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.get<'/users/{userId}/posts/{postId}'>>[1]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Rest30.GetUsersByUserIdPostsByPostIdParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.get<'/users/{userId}/posts/{postId}'>>[1]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.get<'/users/{userId}/posts/{postId}'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest30.GetEdgeDeepResponse>>()(
    await rest30.get('/edge/deep', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.get<'/edge/deep'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.get<'/edge/deep'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest30.GetEdgeCommentsResponse>>()(
    await rest30.get('/edge/comments', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.get<'/edge/comments'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.get<'/edge/comments'>>[1]
    >['header'],
  ) satisfies true;
  exact<unknown>()(await rest30.get('/edge/no-content', null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.get<'/edge/no-content'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.get<'/edge/no-content'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest30.GetEdgeOptionalAllResponse>>()(
    await rest30.get('/edge/optional-all', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.get<'/edge/optional-all'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.get<'/edge/optional-all'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest30.GetEdgeRequiredQueryResponse>>()(
    await rest30.get('/edge/required-query', null as never),
  ) satisfies true;
  exact<AsGenerated<Rest30.GetEdgeRequiredQueryQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.get<'/edge/required-query'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.get<'/edge/required-query'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest30.GetEdgeTreeResponse>>()(
    await rest30.get('/edge/tree', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.get<'/edge/tree'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.get<'/edge/tree'>>[1]
    >['header'],
  ) satisfies true;
  exact<unknown>()(await rest30.get('/edge/header', null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.get<'/edge/header'>>[1]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Rest30.GetEdgeHeaderHeader>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.get<'/edge/header'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest30.GetEdgeEmptyPathResponse>>()(
    await rest30.get('/edge/empty-path', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.get<'/edge/empty-path'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.get<'/edge/empty-path'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest30.PostPrimitivesAllResponse>>()(
    await rest30.post('/primitives/all', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/primitives/all'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/primitives/all'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest30.PostPrimitivesAllBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/primitives/all'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest30.PostCombinatorsOneOfResponse>>()(
    await rest30.post('/combinators/one-of', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/combinators/one-of'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/combinators/one-of'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest30.PostCombinatorsOneOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/combinators/one-of'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest30.PostCombinatorsAnyOfResponse>>()(
    await rest30.post('/combinators/any-of', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/combinators/any-of'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/combinators/any-of'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest30.PostCombinatorsAnyOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/combinators/any-of'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest30.PostCombinatorsAllOfResponse>>()(
    await rest30.post('/combinators/all-of', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/combinators/all-of'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/combinators/all-of'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest30.PostCombinatorsAllOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/combinators/all-of'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest30.PostContentUploadResponse>>()(
    await rest30.post('/content/upload', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/content/upload'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/content/upload'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest30.PostContentUploadBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/content/upload'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest30.PostContentFormResponse>>()(
    await rest30.post('/content/form', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/content/form'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/content/form'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest30.PostContentFormBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/content/form'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest30.PostContentMultiBodyResponse>>()(
    await rest30.post('/content/multi-body', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/content/multi-body'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/content/multi-body'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest30.PostContentMultiBodyBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/content/multi-body'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest30.PostContentCreateUserResponse>>()(
    await rest30.post('/content/create-user', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/content/create-user'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/content/create-user'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest30.PostContentCreateUserBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/content/create-user'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest30.PostEdgeStarContentResponse>>()(
    await rest30.post('/edge/star-content', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/edge/star-content'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/edge/star-content'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest30.PostEdgeStarContentBody> | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/edge/star-content'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest30.PostEdgeDuplicateOneofResponse>>()(
    await rest30.post('/edge/duplicate-oneof', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/edge/duplicate-oneof'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/edge/duplicate-oneof'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest30.PostEdgeDuplicateOneofBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/edge/duplicate-oneof'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest30.PostEdgeReadWriteResponse>>()(
    await rest30.post('/edge/read-write', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/edge/read-write'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/edge/read-write'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest30.PostEdgeReadWriteBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.post<'/edge/read-write'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest30.PutCombinatorsMixedResponse>>()(
    await rest30.put('/combinators/mixed', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.put<'/combinators/mixed'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.put<'/combinators/mixed'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest30.PutCombinatorsMixedBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.put<'/combinators/mixed'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest30.PatchUsersByIdResponse>>()(
    await rest30.patch('/users/{id}', null as never),
  ) satisfies true;
  exact<AsGenerated<Rest30.PatchUsersByIdQuery> | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.patch<'/users/{id}'>>[1]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Rest30.PatchUsersByIdParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.patch<'/users/{id}'>>[1]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.patch<'/users/{id}'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest30.PatchUsersByIdBody> | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.patch<'/users/{id}'>>[1]
    >['body'],
  ) satisfies true;
  exact<unknown>()(await rest30.delete('/users/{id}', null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.delete<'/users/{id}'>>[1]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Rest30.DeleteUsersByIdParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.delete<'/users/{id}'>>[1]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest30.delete<'/users/{id}'>>[1]
    >['header'],
  ) satisfies true;

  // openapi-3.0-complete.rpc.ts
  exact<AsGenerated<Rpc30.GetAllPrimitivesResponse>>()(
    await rpc30.getAllPrimitives(null as never),
  ) satisfies true;
  exact<AsGenerated<Rpc30.GetAllPrimitivesQuery>>()(
    null as unknown as NonNullable<Parameters<typeof rpc30.getAllPrimitives>[0]>['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.getAllPrimitives>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.GetUsersByIdResponse>>()(
    await rpc30.getUsersById(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc30.getUsersById>[0]>['query'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.GetUsersByIdParams>>()(
    null as unknown as NonNullable<Parameters<typeof rpc30.getUsersById>[0]>['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc30.getUsersById>[0]>['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.GetNestedResourceResponse>>()(
    await rpc30.getNestedResource(null as never),
  ) satisfies true;
  exact<AsGenerated<Rpc30.GetNestedResourceQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.getNestedResource>[0]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.GetNestedResourceParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.getNestedResource>[0]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.getNestedResource>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.GetEdgeDeepResponse>>()(
    await rpc30.getEdgeDeep(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc30.getEdgeDeep>[0]>['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc30.getEdgeDeep>[0]>['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.GetEdgeCommentsResponse>>()(
    await rpc30.getEdgeComments(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc30.getEdgeComments>[0]>['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc30.getEdgeComments>[0]>['header'],
  ) satisfies true;
  exact<unknown>()(await rpc30.getEdgeNoContent(null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc30.getEdgeNoContent>[0]>['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.getEdgeNoContent>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.GetEdgeOptionalAllResponse>>()(
    await rpc30.getEdgeOptionalAll(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.getEdgeOptionalAll>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.getEdgeOptionalAll>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.GetEdgeRequiredQueryResponse>>()(
    await rpc30.getEdgeRequiredQuery(null as never),
  ) satisfies true;
  exact<AsGenerated<Rpc30.GetEdgeRequiredQueryQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.getEdgeRequiredQuery>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.getEdgeRequiredQuery>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.GetEdgeTreeResponse>>()(
    await rpc30.getEdgeTree(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc30.getEdgeTree>[0]>['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc30.getEdgeTree>[0]>['header'],
  ) satisfies true;
  exact<unknown>()(await rpc30.getEdgeHeader(null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc30.getEdgeHeader>[0]>['query'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.GetEdgeHeaderHeader>>()(
    null as unknown as NonNullable<Parameters<typeof rpc30.getEdgeHeader>[0]>['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.RootHealthResponse>>()(
    await rpc30.rootHealth(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc30.rootHealth>[0]>['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc30.rootHealth>[0]>['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.CreatePrimitivePayloadResponse>>()(
    await rpc30.createPrimitivePayload(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.createPrimitivePayload>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.createPrimitivePayload>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.CreatePrimitivePayloadBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.createPrimitivePayload>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.PostCombinatorsOneOfResponse>>()(
    await rpc30.postCombinatorsOneOf(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.postCombinatorsOneOf>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.postCombinatorsOneOf>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.PostCombinatorsOneOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.postCombinatorsOneOf>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.PostCombinatorsAnyOfResponse>>()(
    await rpc30.postCombinatorsAnyOf(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.postCombinatorsAnyOf>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.postCombinatorsAnyOf>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.PostCombinatorsAnyOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.postCombinatorsAnyOf>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.PostCombinatorsAllOfResponse>>()(
    await rpc30.postCombinatorsAllOf(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.postCombinatorsAllOf>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.postCombinatorsAllOf>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.PostCombinatorsAllOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.postCombinatorsAllOf>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.PostContentUploadResponse>>()(
    await rpc30.postContentUpload(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.postContentUpload>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.postContentUpload>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.PostContentUploadBody>>()(
    null as unknown as NonNullable<Parameters<typeof rpc30.postContentUpload>[0]>['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.PostContentFormResponse>>()(
    await rpc30.postContentForm(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc30.postContentForm>[0]>['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc30.postContentForm>[0]>['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.PostContentFormBody>>()(
    null as unknown as NonNullable<Parameters<typeof rpc30.postContentForm>[0]>['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.PostContentMultiBodyResponse>>()(
    await rpc30.postContentMultiBody(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.postContentMultiBody>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.postContentMultiBody>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.PostContentMultiBodyBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.postContentMultiBody>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.PostContentCreateUserResponse>>()(
    await rpc30.postContentCreateUser(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.postContentCreateUser>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.postContentCreateUser>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.PostContentCreateUserBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.postContentCreateUser>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.PostEdgeStarContentResponse>>()(
    await rpc30.postEdgeStarContent(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.postEdgeStarContent>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.postEdgeStarContent>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.PostEdgeStarContentBody> | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.postEdgeStarContent>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.PostEdgeDuplicateOneofResponse>>()(
    await rpc30.postEdgeDuplicateOneof(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.postEdgeDuplicateOneof>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.postEdgeDuplicateOneof>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.PostEdgeDuplicateOneofBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.postEdgeDuplicateOneof>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.PostEdgeReadWriteResponse>>()(
    await rpc30.postEdgeReadWrite(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.postEdgeReadWrite>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.postEdgeReadWrite>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.PostEdgeReadWriteBody>>()(
    null as unknown as NonNullable<Parameters<typeof rpc30.postEdgeReadWrite>[0]>['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.PutCombinatorsMixedResponse>>()(
    await rpc30.putCombinatorsMixed(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.putCombinatorsMixed>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.putCombinatorsMixed>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.PutCombinatorsMixedBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc30.putCombinatorsMixed>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.PatchUsersByIdResponse>>()(
    await rpc30.patchUsersById(null as never),
  ) satisfies true;
  exact<AsGenerated<Rpc30.PatchUsersByIdQuery> | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc30.patchUsersById>[0]>['query'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.PatchUsersByIdParams>>()(
    null as unknown as NonNullable<Parameters<typeof rpc30.patchUsersById>[0]>['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc30.patchUsersById>[0]>['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.PatchUsersByIdBody> | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc30.patchUsersById>[0]>['body'],
  ) satisfies true;
  exact<unknown>()(await rpc30.deleteUsersById(null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc30.deleteUsersById>[0]>['query'],
  ) satisfies true;
  exact<AsGenerated<Rpc30.DeleteUsersByIdParams>>()(
    null as unknown as NonNullable<Parameters<typeof rpc30.deleteUsersById>[0]>['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc30.deleteUsersById>[0]>['header'],
  ) satisfies true;

  // openapi-3.0-complete.rpc-group.ts
  exact<AsGenerated<Group30.GetPrimitivesAllResponse>>()(
    await group30.primitives.getPrimitivesAll(null as never),
  ) satisfies true;
  exact<AsGenerated<Group30.GetPrimitivesAllQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.primitives.getPrimitivesAll>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.primitives.getPrimitivesAll>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group30.PostPrimitivesAllResponse>>()(
    await group30.primitives.postPrimitivesAll(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.primitives.postPrimitivesAll>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.primitives.postPrimitivesAll>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group30.PostPrimitivesAllBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.primitives.postPrimitivesAll>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group30.GetUsersByIdResponse>>()(
    await group30.refs.getUsersById(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.refs.getUsersById>[0]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Group30.GetUsersByIdParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.refs.getUsersById>[0]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.refs.getUsersById>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group30.PostContentCreateUserResponse>>()(
    await group30.refs.postContentCreateUser(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.refs.postContentCreateUser>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.refs.postContentCreateUser>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group30.PostContentCreateUserBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.refs.postContentCreateUser>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group30.PatchUsersByIdResponse>>()(
    await group30.refs.patchUsersById(null as never),
  ) satisfies true;
  exact<AsGenerated<Group30.PatchUsersByIdQuery> | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.refs.patchUsersById>[0]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Group30.PatchUsersByIdParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.refs.patchUsersById>[0]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.refs.patchUsersById>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group30.PatchUsersByIdBody> | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.refs.patchUsersById>[0]
    >['body'],
  ) satisfies true;
  exact<unknown>()(await group30.refs.deleteUsersById(null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.refs.deleteUsersById>[0]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Group30.DeleteUsersByIdParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.refs.deleteUsersById>[0]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.refs.deleteUsersById>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group30.GetUsersByUserIdPostsByPostIdResponse>>()(
    await group30.edge.getUsersByUserIdPostsByPostId(null as never),
  ) satisfies true;
  exact<AsGenerated<Group30.GetUsersByUserIdPostsByPostIdQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.edge.getUsersByUserIdPostsByPostId>[0]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Group30.GetUsersByUserIdPostsByPostIdParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.edge.getUsersByUserIdPostsByPostId>[0]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.edge.getUsersByUserIdPostsByPostId>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group30.GetEdgeDeepResponse>>()(
    await group30.edge.getEdgeDeep(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.edge.getEdgeDeep>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.edge.getEdgeDeep>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group30.GetEdgeCommentsResponse>>()(
    await group30.edge.getEdgeComments(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.edge.getEdgeComments>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.edge.getEdgeComments>[0]
    >['header'],
  ) satisfies true;
  exact<unknown>()(await group30.edge.getEdgeNoContent(null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.edge.getEdgeNoContent>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.edge.getEdgeNoContent>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group30.GetEdgeOptionalAllResponse>>()(
    await group30.edge.getEdgeOptionalAll(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.edge.getEdgeOptionalAll>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.edge.getEdgeOptionalAll>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group30.GetEdgeRequiredQueryResponse>>()(
    await group30.edge.getEdgeRequiredQuery(null as never),
  ) satisfies true;
  exact<AsGenerated<Group30.GetEdgeRequiredQueryQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.edge.getEdgeRequiredQuery>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.edge.getEdgeRequiredQuery>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group30.GetEdgeTreeResponse>>()(
    await group30.edge.getEdgeTree(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.edge.getEdgeTree>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.edge.getEdgeTree>[0]
    >['header'],
  ) satisfies true;
  exact<unknown>()(await group30.edge.getEdgeHeader(null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.edge.getEdgeHeader>[0]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Group30.GetEdgeHeaderHeader>>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.edge.getEdgeHeader>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group30.GetEdgeEmptyPathResponse>>()(
    await group30.edge.getEdgeEmptyPath(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.edge.getEdgeEmptyPath>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.edge.getEdgeEmptyPath>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group30.PostEdgeStarContentResponse>>()(
    await group30.edge.postEdgeStarContent(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.edge.postEdgeStarContent>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.edge.postEdgeStarContent>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group30.PostEdgeStarContentBody> | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.edge.postEdgeStarContent>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group30.PostEdgeDuplicateOneofResponse>>()(
    await group30.edge.postEdgeDuplicateOneof(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.edge.postEdgeDuplicateOneof>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.edge.postEdgeDuplicateOneof>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group30.PostEdgeDuplicateOneofBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.edge.postEdgeDuplicateOneof>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group30.PostEdgeReadWriteResponse>>()(
    await group30.edge.postEdgeReadWrite(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.edge.postEdgeReadWrite>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.edge.postEdgeReadWrite>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group30.PostEdgeReadWriteBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.edge.postEdgeReadWrite>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group30.PostCombinatorsOneOfResponse>>()(
    await group30.combinators.postCombinatorsOneOf(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.combinators.postCombinatorsOneOf>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.combinators.postCombinatorsOneOf>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group30.PostCombinatorsOneOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.combinators.postCombinatorsOneOf>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group30.PostCombinatorsAnyOfResponse>>()(
    await group30.combinators.postCombinatorsAnyOf(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.combinators.postCombinatorsAnyOf>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.combinators.postCombinatorsAnyOf>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group30.PostCombinatorsAnyOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.combinators.postCombinatorsAnyOf>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group30.PostCombinatorsAllOfResponse>>()(
    await group30.combinators.postCombinatorsAllOf(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.combinators.postCombinatorsAllOf>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.combinators.postCombinatorsAllOf>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group30.PostCombinatorsAllOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.combinators.postCombinatorsAllOf>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group30.PostEdgeDuplicateOneofResponse>>()(
    await group30.combinators.postEdgeDuplicateOneof(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.combinators.postEdgeDuplicateOneof>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.combinators.postEdgeDuplicateOneof>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group30.PostEdgeDuplicateOneofBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.combinators.postEdgeDuplicateOneof>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group30.PutCombinatorsMixedResponse>>()(
    await group30.combinators.putCombinatorsMixed(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.combinators.putCombinatorsMixed>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.combinators.putCombinatorsMixed>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group30.PutCombinatorsMixedBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.combinators.putCombinatorsMixed>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group30.PostContentUploadResponse>>()(
    await group30.content.postContentUpload(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.content.postContentUpload>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.content.postContentUpload>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group30.PostContentUploadBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.content.postContentUpload>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group30.PostContentFormResponse>>()(
    await group30.content.postContentForm(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.content.postContentForm>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.content.postContentForm>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group30.PostContentFormBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.content.postContentForm>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group30.PostContentMultiBodyResponse>>()(
    await group30.content.postContentMultiBody(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.content.postContentMultiBody>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.content.postContentMultiBody>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group30.PostContentMultiBodyBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.content.postContentMultiBody>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group30.PostContentCreateUserResponse>>()(
    await group30.content.postContentCreateUser(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.content.postContentCreateUser>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.content.postContentCreateUser>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group30.PostContentCreateUserBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group30.content.postContentCreateUser>[0]
    >['body'],
  ) satisfies true;

  // openapi-3.0-complete.loose-number.ts
  exact<AsGenerated<Loose30.GetPrimitivesAllResponse>>()(
    await loose30.get('/primitives/all', null as never),
  ) satisfies true;
  exact<AsGenerated<Loose30.GetPrimitivesAllQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.get<'/primitives/all'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.get<'/primitives/all'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Loose30.GetUsersByIdResponse>>()(
    await loose30.get('/users/{id}', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.get<'/users/{id}'>>[1]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Loose30.GetUsersByIdParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.get<'/users/{id}'>>[1]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.get<'/users/{id}'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Loose30.GetUsersByUserIdPostsByPostIdResponse>>()(
    await loose30.get('/users/{userId}/posts/{postId}', null as never),
  ) satisfies true;
  exact<AsGenerated<Loose30.GetUsersByUserIdPostsByPostIdQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.get<'/users/{userId}/posts/{postId}'>>[1]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Loose30.GetUsersByUserIdPostsByPostIdParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.get<'/users/{userId}/posts/{postId}'>>[1]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.get<'/users/{userId}/posts/{postId}'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Loose30.GetEdgeDeepResponse>>()(
    await loose30.get('/edge/deep', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.get<'/edge/deep'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.get<'/edge/deep'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Loose30.GetEdgeCommentsResponse>>()(
    await loose30.get('/edge/comments', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.get<'/edge/comments'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.get<'/edge/comments'>>[1]
    >['header'],
  ) satisfies true;
  exact<unknown>()(await loose30.get('/edge/no-content', null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.get<'/edge/no-content'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.get<'/edge/no-content'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Loose30.GetEdgeOptionalAllResponse>>()(
    await loose30.get('/edge/optional-all', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.get<'/edge/optional-all'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.get<'/edge/optional-all'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Loose30.GetEdgeRequiredQueryResponse>>()(
    await loose30.get('/edge/required-query', null as never),
  ) satisfies true;
  exact<AsGenerated<Loose30.GetEdgeRequiredQueryQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.get<'/edge/required-query'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.get<'/edge/required-query'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Loose30.GetEdgeTreeResponse>>()(
    await loose30.get('/edge/tree', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.get<'/edge/tree'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.get<'/edge/tree'>>[1]
    >['header'],
  ) satisfies true;
  exact<unknown>()(await loose30.get('/edge/header', null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.get<'/edge/header'>>[1]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Loose30.GetEdgeHeaderHeader>>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.get<'/edge/header'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Loose30.GetEdgeEmptyPathResponse>>()(
    await loose30.get('/edge/empty-path', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.get<'/edge/empty-path'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.get<'/edge/empty-path'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Loose30.PostPrimitivesAllResponse>>()(
    await loose30.post('/primitives/all', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/primitives/all'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/primitives/all'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Loose30.PostPrimitivesAllBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/primitives/all'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Loose30.PostCombinatorsOneOfResponse>>()(
    await loose30.post('/combinators/one-of', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/combinators/one-of'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/combinators/one-of'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Loose30.PostCombinatorsOneOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/combinators/one-of'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Loose30.PostCombinatorsAnyOfResponse>>()(
    await loose30.post('/combinators/any-of', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/combinators/any-of'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/combinators/any-of'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Loose30.PostCombinatorsAnyOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/combinators/any-of'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Loose30.PostCombinatorsAllOfResponse>>()(
    await loose30.post('/combinators/all-of', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/combinators/all-of'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/combinators/all-of'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Loose30.PostCombinatorsAllOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/combinators/all-of'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Loose30.PostContentUploadResponse>>()(
    await loose30.post('/content/upload', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/content/upload'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/content/upload'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Loose30.PostContentUploadBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/content/upload'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Loose30.PostContentFormResponse>>()(
    await loose30.post('/content/form', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/content/form'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/content/form'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Loose30.PostContentFormBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/content/form'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Loose30.PostContentMultiBodyResponse>>()(
    await loose30.post('/content/multi-body', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/content/multi-body'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/content/multi-body'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Loose30.PostContentMultiBodyBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/content/multi-body'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Loose30.PostContentCreateUserResponse>>()(
    await loose30.post('/content/create-user', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/content/create-user'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/content/create-user'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Loose30.PostContentCreateUserBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/content/create-user'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Loose30.PostEdgeStarContentResponse>>()(
    await loose30.post('/edge/star-content', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/edge/star-content'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/edge/star-content'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Loose30.PostEdgeStarContentBody> | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/edge/star-content'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Loose30.PostEdgeDuplicateOneofResponse>>()(
    await loose30.post('/edge/duplicate-oneof', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/edge/duplicate-oneof'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/edge/duplicate-oneof'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Loose30.PostEdgeDuplicateOneofBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/edge/duplicate-oneof'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Loose30.PostEdgeReadWriteResponse>>()(
    await loose30.post('/edge/read-write', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/edge/read-write'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/edge/read-write'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Loose30.PostEdgeReadWriteBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.post<'/edge/read-write'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Loose30.PutCombinatorsMixedResponse>>()(
    await loose30.put('/combinators/mixed', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.put<'/combinators/mixed'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.put<'/combinators/mixed'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Loose30.PutCombinatorsMixedBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.put<'/combinators/mixed'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Loose30.PatchUsersByIdResponse>>()(
    await loose30.patch('/users/{id}', null as never),
  ) satisfies true;
  exact<AsGenerated<Loose30.PatchUsersByIdQuery> | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.patch<'/users/{id}'>>[1]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Loose30.PatchUsersByIdParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.patch<'/users/{id}'>>[1]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.patch<'/users/{id}'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Loose30.PatchUsersByIdBody> | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.patch<'/users/{id}'>>[1]
    >['body'],
  ) satisfies true;
  exact<unknown>()(await loose30.delete('/users/{id}', null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.delete<'/users/{id}'>>[1]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Loose30.DeleteUsersByIdParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.delete<'/users/{id}'>>[1]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof loose30.delete<'/users/{id}'>>[1]
    >['header'],
  ) satisfies true;

  // openapi-3.1-complete.rest.ts
  exact<AsGenerated<Rest31.GetPrimitivesAllResponse>>()(
    await rest31.get('/primitives/all', null as never),
  ) satisfies true;
  exact<AsGenerated<Rest31.GetPrimitivesAllQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.get<'/primitives/all'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.get<'/primitives/all'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest31.GetUsersByIdResponse>>()(
    await rest31.get('/users/{id}', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.get<'/users/{id}'>>[1]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Rest31.GetUsersByIdParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.get<'/users/{id}'>>[1]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.get<'/users/{id}'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest31.GetUsersByUserIdPostsByPostIdResponse>>()(
    await rest31.get('/users/{userId}/posts/{postId}', null as never),
  ) satisfies true;
  exact<AsGenerated<Rest31.GetUsersByUserIdPostsByPostIdQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.get<'/users/{userId}/posts/{postId}'>>[1]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Rest31.GetUsersByUserIdPostsByPostIdParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.get<'/users/{userId}/posts/{postId}'>>[1]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.get<'/users/{userId}/posts/{postId}'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest31.GetEdgeDeepResponse>>()(
    await rest31.get('/edge/deep', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.get<'/edge/deep'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.get<'/edge/deep'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest31.GetEdgeCommentsResponse>>()(
    await rest31.get('/edge/comments', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.get<'/edge/comments'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.get<'/edge/comments'>>[1]
    >['header'],
  ) satisfies true;
  exact<unknown>()(await rest31.get('/edge/no-content', null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.get<'/edge/no-content'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.get<'/edge/no-content'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest31.GetEdgeOptionalAllResponse>>()(
    await rest31.get('/edge/optional-all', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.get<'/edge/optional-all'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.get<'/edge/optional-all'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest31.GetEdgeRequiredQueryResponse>>()(
    await rest31.get('/edge/required-query', null as never),
  ) satisfies true;
  exact<AsGenerated<Rest31.GetEdgeRequiredQueryQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.get<'/edge/required-query'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.get<'/edge/required-query'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest31.GetEdgeTreeResponse>>()(
    await rest31.get('/edge/tree', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.get<'/edge/tree'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.get<'/edge/tree'>>[1]
    >['header'],
  ) satisfies true;
  exact<unknown>()(await rest31.get('/edge/header', null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.get<'/edge/header'>>[1]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Rest31.GetEdgeHeaderHeader>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.get<'/edge/header'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest31.GetEdgeEmptyPathResponse>>()(
    await rest31.get('/edge/empty-path', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.get<'/edge/empty-path'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.get<'/edge/empty-path'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PostPrimitivesAllResponse>>()(
    await rest31.post('/primitives/all', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/primitives/all'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/primitives/all'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PostPrimitivesAllBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/primitives/all'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PostCombinatorsOneOfResponse>>()(
    await rest31.post('/combinators/one-of', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/combinators/one-of'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/combinators/one-of'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PostCombinatorsOneOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/combinators/one-of'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PostCombinatorsAnyOfResponse>>()(
    await rest31.post('/combinators/any-of', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/combinators/any-of'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/combinators/any-of'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PostCombinatorsAnyOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/combinators/any-of'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PostCombinatorsAllOfResponse>>()(
    await rest31.post('/combinators/all-of', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/combinators/all-of'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/combinators/all-of'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PostCombinatorsAllOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/combinators/all-of'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PostContentUploadResponse>>()(
    await rest31.post('/content/upload', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/content/upload'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/content/upload'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PostContentUploadBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/content/upload'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PostContentFormResponse>>()(
    await rest31.post('/content/form', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/content/form'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/content/form'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PostContentFormBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/content/form'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PostContentMultiBodyResponse>>()(
    await rest31.post('/content/multi-body', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/content/multi-body'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/content/multi-body'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PostContentMultiBodyBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/content/multi-body'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PostContentCreateUserResponse>>()(
    await rest31.post('/content/create-user', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/content/create-user'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/content/create-user'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PostContentCreateUserBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/content/create-user'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PostEdgeStarContentResponse>>()(
    await rest31.post('/edge/star-content', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/edge/star-content'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/edge/star-content'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PostEdgeStarContentBody> | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/edge/star-content'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PostEdgeDuplicateOneofResponse>>()(
    await rest31.post('/edge/duplicate-oneof', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/edge/duplicate-oneof'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/edge/duplicate-oneof'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PostEdgeDuplicateOneofBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/edge/duplicate-oneof'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PostEdgeReadWriteResponse>>()(
    await rest31.post('/edge/read-write', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/edge/read-write'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/edge/read-write'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PostEdgeReadWriteBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/edge/read-write'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PostOas31ConstMultiResponse>>()(
    await rest31.post('/oas31/const-multi', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/oas31/const-multi'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/oas31/const-multi'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PostOas31ConstMultiBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.post<'/oas31/const-multi'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PutCombinatorsMixedResponse>>()(
    await rest31.put('/combinators/mixed', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.put<'/combinators/mixed'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.put<'/combinators/mixed'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PutCombinatorsMixedBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.put<'/combinators/mixed'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PatchUsersByIdResponse>>()(
    await rest31.patch('/users/{id}', null as never),
  ) satisfies true;
  exact<AsGenerated<Rest31.PatchUsersByIdQuery> | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.patch<'/users/{id}'>>[1]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PatchUsersByIdParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.patch<'/users/{id}'>>[1]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.patch<'/users/{id}'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest31.PatchUsersByIdBody> | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.patch<'/users/{id}'>>[1]
    >['body'],
  ) satisfies true;
  exact<unknown>()(await rest31.delete('/users/{id}', null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.delete<'/users/{id}'>>[1]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Rest31.DeleteUsersByIdParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.delete<'/users/{id}'>>[1]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest31.delete<'/users/{id}'>>[1]
    >['header'],
  ) satisfies true;

  // openapi-3.1-complete.rpc.ts
  exact<AsGenerated<Rpc31.GetAllPrimitivesResponse>>()(
    await rpc31.getAllPrimitives(null as never),
  ) satisfies true;
  exact<AsGenerated<Rpc31.GetAllPrimitivesQuery>>()(
    null as unknown as NonNullable<Parameters<typeof rpc31.getAllPrimitives>[0]>['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.getAllPrimitives>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.GetUsersByIdResponse>>()(
    await rpc31.getUsersById(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc31.getUsersById>[0]>['query'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.GetUsersByIdParams>>()(
    null as unknown as NonNullable<Parameters<typeof rpc31.getUsersById>[0]>['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc31.getUsersById>[0]>['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.GetNestedResourceResponse>>()(
    await rpc31.getNestedResource(null as never),
  ) satisfies true;
  exact<AsGenerated<Rpc31.GetNestedResourceQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.getNestedResource>[0]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.GetNestedResourceParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.getNestedResource>[0]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.getNestedResource>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.GetEdgeDeepResponse>>()(
    await rpc31.getEdgeDeep(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc31.getEdgeDeep>[0]>['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc31.getEdgeDeep>[0]>['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.GetEdgeCommentsResponse>>()(
    await rpc31.getEdgeComments(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc31.getEdgeComments>[0]>['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc31.getEdgeComments>[0]>['header'],
  ) satisfies true;
  exact<unknown>()(await rpc31.getEdgeNoContent(null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc31.getEdgeNoContent>[0]>['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.getEdgeNoContent>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.GetEdgeOptionalAllResponse>>()(
    await rpc31.getEdgeOptionalAll(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.getEdgeOptionalAll>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.getEdgeOptionalAll>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.GetEdgeRequiredQueryResponse>>()(
    await rpc31.getEdgeRequiredQuery(null as never),
  ) satisfies true;
  exact<AsGenerated<Rpc31.GetEdgeRequiredQueryQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.getEdgeRequiredQuery>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.getEdgeRequiredQuery>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.GetEdgeTreeResponse>>()(
    await rpc31.getEdgeTree(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc31.getEdgeTree>[0]>['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc31.getEdgeTree>[0]>['header'],
  ) satisfies true;
  exact<unknown>()(await rpc31.getEdgeHeader(null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc31.getEdgeHeader>[0]>['query'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.GetEdgeHeaderHeader>>()(
    null as unknown as NonNullable<Parameters<typeof rpc31.getEdgeHeader>[0]>['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.RootHealthResponse>>()(
    await rpc31.rootHealth(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc31.rootHealth>[0]>['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc31.rootHealth>[0]>['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.CreatePrimitivePayloadResponse>>()(
    await rpc31.createPrimitivePayload(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.createPrimitivePayload>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.createPrimitivePayload>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.CreatePrimitivePayloadBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.createPrimitivePayload>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.PostCombinatorsOneOfResponse>>()(
    await rpc31.postCombinatorsOneOf(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.postCombinatorsOneOf>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.postCombinatorsOneOf>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.PostCombinatorsOneOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.postCombinatorsOneOf>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.PostCombinatorsAnyOfResponse>>()(
    await rpc31.postCombinatorsAnyOf(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.postCombinatorsAnyOf>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.postCombinatorsAnyOf>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.PostCombinatorsAnyOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.postCombinatorsAnyOf>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.PostCombinatorsAllOfResponse>>()(
    await rpc31.postCombinatorsAllOf(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.postCombinatorsAllOf>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.postCombinatorsAllOf>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.PostCombinatorsAllOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.postCombinatorsAllOf>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.PostContentUploadResponse>>()(
    await rpc31.postContentUpload(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.postContentUpload>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.postContentUpload>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.PostContentUploadBody>>()(
    null as unknown as NonNullable<Parameters<typeof rpc31.postContentUpload>[0]>['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.PostContentFormResponse>>()(
    await rpc31.postContentForm(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc31.postContentForm>[0]>['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc31.postContentForm>[0]>['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.PostContentFormBody>>()(
    null as unknown as NonNullable<Parameters<typeof rpc31.postContentForm>[0]>['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.PostContentMultiBodyResponse>>()(
    await rpc31.postContentMultiBody(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.postContentMultiBody>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.postContentMultiBody>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.PostContentMultiBodyBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.postContentMultiBody>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.PostContentCreateUserResponse>>()(
    await rpc31.postContentCreateUser(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.postContentCreateUser>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.postContentCreateUser>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.PostContentCreateUserBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.postContentCreateUser>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.PostEdgeStarContentResponse>>()(
    await rpc31.postEdgeStarContent(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.postEdgeStarContent>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.postEdgeStarContent>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.PostEdgeStarContentBody> | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.postEdgeStarContent>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.PostEdgeDuplicateOneofResponse>>()(
    await rpc31.postEdgeDuplicateOneof(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.postEdgeDuplicateOneof>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.postEdgeDuplicateOneof>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.PostEdgeDuplicateOneofBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.postEdgeDuplicateOneof>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.PostEdgeReadWriteResponse>>()(
    await rpc31.postEdgeReadWrite(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.postEdgeReadWrite>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.postEdgeReadWrite>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.PostEdgeReadWriteBody>>()(
    null as unknown as NonNullable<Parameters<typeof rpc31.postEdgeReadWrite>[0]>['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.PostOas31ConstMultiResponse>>()(
    await rpc31.postOas31ConstMulti(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.postOas31ConstMulti>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.postOas31ConstMulti>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.PostOas31ConstMultiBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.postOas31ConstMulti>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.PutCombinatorsMixedResponse>>()(
    await rpc31.putCombinatorsMixed(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.putCombinatorsMixed>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.putCombinatorsMixed>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.PutCombinatorsMixedBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc31.putCombinatorsMixed>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.PatchUsersByIdResponse>>()(
    await rpc31.patchUsersById(null as never),
  ) satisfies true;
  exact<AsGenerated<Rpc31.PatchUsersByIdQuery> | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc31.patchUsersById>[0]>['query'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.PatchUsersByIdParams>>()(
    null as unknown as NonNullable<Parameters<typeof rpc31.patchUsersById>[0]>['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc31.patchUsersById>[0]>['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.PatchUsersByIdBody> | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc31.patchUsersById>[0]>['body'],
  ) satisfies true;
  exact<unknown>()(await rpc31.deleteUsersById(null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc31.deleteUsersById>[0]>['query'],
  ) satisfies true;
  exact<AsGenerated<Rpc31.DeleteUsersByIdParams>>()(
    null as unknown as NonNullable<Parameters<typeof rpc31.deleteUsersById>[0]>['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc31.deleteUsersById>[0]>['header'],
  ) satisfies true;

  // openapi-3.1-complete.rpc-group.ts
  exact<AsGenerated<Group31.GetPrimitivesAllResponse>>()(
    await group31.primitives.getPrimitivesAll(null as never),
  ) satisfies true;
  exact<AsGenerated<Group31.GetPrimitivesAllQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.primitives.getPrimitivesAll>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.primitives.getPrimitivesAll>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group31.PostPrimitivesAllResponse>>()(
    await group31.primitives.postPrimitivesAll(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.primitives.postPrimitivesAll>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.primitives.postPrimitivesAll>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group31.PostPrimitivesAllBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.primitives.postPrimitivesAll>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group31.GetUsersByIdResponse>>()(
    await group31.refs.getUsersById(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.refs.getUsersById>[0]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Group31.GetUsersByIdParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.refs.getUsersById>[0]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.refs.getUsersById>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group31.PostContentCreateUserResponse>>()(
    await group31.refs.postContentCreateUser(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.refs.postContentCreateUser>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.refs.postContentCreateUser>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group31.PostContentCreateUserBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.refs.postContentCreateUser>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group31.PatchUsersByIdResponse>>()(
    await group31.refs.patchUsersById(null as never),
  ) satisfies true;
  exact<AsGenerated<Group31.PatchUsersByIdQuery> | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.refs.patchUsersById>[0]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Group31.PatchUsersByIdParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.refs.patchUsersById>[0]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.refs.patchUsersById>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group31.PatchUsersByIdBody> | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.refs.patchUsersById>[0]
    >['body'],
  ) satisfies true;
  exact<unknown>()(await group31.refs.deleteUsersById(null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.refs.deleteUsersById>[0]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Group31.DeleteUsersByIdParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.refs.deleteUsersById>[0]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.refs.deleteUsersById>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group31.GetUsersByUserIdPostsByPostIdResponse>>()(
    await group31.edge.getUsersByUserIdPostsByPostId(null as never),
  ) satisfies true;
  exact<AsGenerated<Group31.GetUsersByUserIdPostsByPostIdQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.edge.getUsersByUserIdPostsByPostId>[0]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Group31.GetUsersByUserIdPostsByPostIdParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.edge.getUsersByUserIdPostsByPostId>[0]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.edge.getUsersByUserIdPostsByPostId>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group31.GetEdgeDeepResponse>>()(
    await group31.edge.getEdgeDeep(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.edge.getEdgeDeep>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.edge.getEdgeDeep>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group31.GetEdgeCommentsResponse>>()(
    await group31.edge.getEdgeComments(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.edge.getEdgeComments>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.edge.getEdgeComments>[0]
    >['header'],
  ) satisfies true;
  exact<unknown>()(await group31.edge.getEdgeNoContent(null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.edge.getEdgeNoContent>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.edge.getEdgeNoContent>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group31.GetEdgeOptionalAllResponse>>()(
    await group31.edge.getEdgeOptionalAll(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.edge.getEdgeOptionalAll>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.edge.getEdgeOptionalAll>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group31.GetEdgeRequiredQueryResponse>>()(
    await group31.edge.getEdgeRequiredQuery(null as never),
  ) satisfies true;
  exact<AsGenerated<Group31.GetEdgeRequiredQueryQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.edge.getEdgeRequiredQuery>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.edge.getEdgeRequiredQuery>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group31.GetEdgeTreeResponse>>()(
    await group31.edge.getEdgeTree(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.edge.getEdgeTree>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.edge.getEdgeTree>[0]
    >['header'],
  ) satisfies true;
  exact<unknown>()(await group31.edge.getEdgeHeader(null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.edge.getEdgeHeader>[0]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Group31.GetEdgeHeaderHeader>>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.edge.getEdgeHeader>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group31.GetEdgeEmptyPathResponse>>()(
    await group31.edge.getEdgeEmptyPath(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.edge.getEdgeEmptyPath>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.edge.getEdgeEmptyPath>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group31.PostEdgeStarContentResponse>>()(
    await group31.edge.postEdgeStarContent(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.edge.postEdgeStarContent>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.edge.postEdgeStarContent>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group31.PostEdgeStarContentBody> | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.edge.postEdgeStarContent>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group31.PostEdgeDuplicateOneofResponse>>()(
    await group31.edge.postEdgeDuplicateOneof(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.edge.postEdgeDuplicateOneof>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.edge.postEdgeDuplicateOneof>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group31.PostEdgeDuplicateOneofBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.edge.postEdgeDuplicateOneof>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group31.PostEdgeReadWriteResponse>>()(
    await group31.edge.postEdgeReadWrite(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.edge.postEdgeReadWrite>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.edge.postEdgeReadWrite>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group31.PostEdgeReadWriteBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.edge.postEdgeReadWrite>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group31.PostCombinatorsOneOfResponse>>()(
    await group31.combinators.postCombinatorsOneOf(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.combinators.postCombinatorsOneOf>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.combinators.postCombinatorsOneOf>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group31.PostCombinatorsOneOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.combinators.postCombinatorsOneOf>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group31.PostCombinatorsAnyOfResponse>>()(
    await group31.combinators.postCombinatorsAnyOf(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.combinators.postCombinatorsAnyOf>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.combinators.postCombinatorsAnyOf>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group31.PostCombinatorsAnyOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.combinators.postCombinatorsAnyOf>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group31.PostCombinatorsAllOfResponse>>()(
    await group31.combinators.postCombinatorsAllOf(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.combinators.postCombinatorsAllOf>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.combinators.postCombinatorsAllOf>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group31.PostCombinatorsAllOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.combinators.postCombinatorsAllOf>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group31.PostEdgeDuplicateOneofResponse>>()(
    await group31.combinators.postEdgeDuplicateOneof(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.combinators.postEdgeDuplicateOneof>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.combinators.postEdgeDuplicateOneof>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group31.PostEdgeDuplicateOneofBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.combinators.postEdgeDuplicateOneof>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group31.PutCombinatorsMixedResponse>>()(
    await group31.combinators.putCombinatorsMixed(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.combinators.putCombinatorsMixed>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.combinators.putCombinatorsMixed>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group31.PutCombinatorsMixedBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.combinators.putCombinatorsMixed>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group31.PostContentUploadResponse>>()(
    await group31.content.postContentUpload(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.content.postContentUpload>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.content.postContentUpload>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group31.PostContentUploadBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.content.postContentUpload>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group31.PostContentFormResponse>>()(
    await group31.content.postContentForm(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.content.postContentForm>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.content.postContentForm>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group31.PostContentFormBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.content.postContentForm>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group31.PostContentMultiBodyResponse>>()(
    await group31.content.postContentMultiBody(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.content.postContentMultiBody>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.content.postContentMultiBody>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group31.PostContentMultiBodyBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.content.postContentMultiBody>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group31.PostContentCreateUserResponse>>()(
    await group31.content.postContentCreateUser(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.content.postContentCreateUser>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.content.postContentCreateUser>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group31.PostContentCreateUserBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.content.postContentCreateUser>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group31.PostOas31ConstMultiResponse>>()(
    await group31.oas_31.postOas31ConstMulti(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.oas_31.postOas31ConstMulti>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.oas_31.postOas31ConstMulti>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group31.PostOas31ConstMultiBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group31.oas_31.postOas31ConstMulti>[0]
    >['body'],
  ) satisfies true;

  // openapi-3.2-complete.rest.ts
  exact<AsGenerated<Rest32.GetPrimitivesAllResponse>>()(
    await rest32.get('/primitives/all', null as never),
  ) satisfies true;
  exact<AsGenerated<Rest32.GetPrimitivesAllQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.get<'/primitives/all'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.get<'/primitives/all'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest32.GetUsersByIdResponse>>()(
    await rest32.get('/users/{id}', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.get<'/users/{id}'>>[1]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Rest32.GetUsersByIdParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.get<'/users/{id}'>>[1]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.get<'/users/{id}'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest32.GetUsersByUserIdPostsByPostIdResponse>>()(
    await rest32.get('/users/{userId}/posts/{postId}', null as never),
  ) satisfies true;
  exact<AsGenerated<Rest32.GetUsersByUserIdPostsByPostIdQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.get<'/users/{userId}/posts/{postId}'>>[1]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Rest32.GetUsersByUserIdPostsByPostIdParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.get<'/users/{userId}/posts/{postId}'>>[1]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.get<'/users/{userId}/posts/{postId}'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest32.GetEdgeDeepResponse>>()(
    await rest32.get('/edge/deep', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.get<'/edge/deep'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.get<'/edge/deep'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest32.GetEdgeCommentsResponse>>()(
    await rest32.get('/edge/comments', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.get<'/edge/comments'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.get<'/edge/comments'>>[1]
    >['header'],
  ) satisfies true;
  exact<unknown>()(await rest32.get('/edge/no-content', null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.get<'/edge/no-content'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.get<'/edge/no-content'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest32.GetEdgeOptionalAllResponse>>()(
    await rest32.get('/edge/optional-all', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.get<'/edge/optional-all'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.get<'/edge/optional-all'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest32.GetEdgeRequiredQueryResponse>>()(
    await rest32.get('/edge/required-query', null as never),
  ) satisfies true;
  exact<AsGenerated<Rest32.GetEdgeRequiredQueryQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.get<'/edge/required-query'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.get<'/edge/required-query'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest32.GetEdgeTreeResponse>>()(
    await rest32.get('/edge/tree', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.get<'/edge/tree'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.get<'/edge/tree'>>[1]
    >['header'],
  ) satisfies true;
  exact<unknown>()(await rest32.get('/edge/header', null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.get<'/edge/header'>>[1]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Rest32.GetEdgeHeaderHeader>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.get<'/edge/header'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest32.GetOas32QuerystringResponse>>()(
    await rest32.get('/oas32/querystring', null as never),
  ) satisfies true;
  exact<AsGenerated<Rest32.GetOas32QuerystringQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.get<'/oas32/querystring'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.get<'/oas32/querystring'>>[1]
    >['header'],
  ) satisfies true;
  exact<SseStream<AsGenerated<Rest32.GetOas32SseResponse>>>()(
    await rest32.get('/oas32/sse', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.get<'/oas32/sse'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.get<'/oas32/sse'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest32.GetEdgeEmptyPathResponse>>()(
    await rest32.get('/edge/empty-path', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.get<'/edge/empty-path'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.get<'/edge/empty-path'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PostPrimitivesAllResponse>>()(
    await rest32.post('/primitives/all', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/primitives/all'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/primitives/all'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PostPrimitivesAllBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/primitives/all'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PostCombinatorsOneOfResponse>>()(
    await rest32.post('/combinators/one-of', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/combinators/one-of'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/combinators/one-of'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PostCombinatorsOneOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/combinators/one-of'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PostCombinatorsAnyOfResponse>>()(
    await rest32.post('/combinators/any-of', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/combinators/any-of'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/combinators/any-of'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PostCombinatorsAnyOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/combinators/any-of'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PostCombinatorsAllOfResponse>>()(
    await rest32.post('/combinators/all-of', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/combinators/all-of'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/combinators/all-of'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PostCombinatorsAllOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/combinators/all-of'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PostContentUploadResponse>>()(
    await rest32.post('/content/upload', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/content/upload'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/content/upload'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PostContentUploadBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/content/upload'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PostContentFormResponse>>()(
    await rest32.post('/content/form', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/content/form'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/content/form'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PostContentFormBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/content/form'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PostContentMultiBodyResponse>>()(
    await rest32.post('/content/multi-body', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/content/multi-body'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/content/multi-body'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PostContentMultiBodyBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/content/multi-body'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PostContentCreateUserResponse>>()(
    await rest32.post('/content/create-user', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/content/create-user'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/content/create-user'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PostContentCreateUserBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/content/create-user'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PostEdgeStarContentResponse>>()(
    await rest32.post('/edge/star-content', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/edge/star-content'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/edge/star-content'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PostEdgeStarContentBody> | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/edge/star-content'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PostEdgeDuplicateOneofResponse>>()(
    await rest32.post('/edge/duplicate-oneof', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/edge/duplicate-oneof'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/edge/duplicate-oneof'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PostEdgeDuplicateOneofBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/edge/duplicate-oneof'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PostEdgeReadWriteResponse>>()(
    await rest32.post('/edge/read-write', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/edge/read-write'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/edge/read-write'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PostEdgeReadWriteBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/edge/read-write'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PostOas31ConstMultiResponse>>()(
    await rest32.post('/oas31/const-multi', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/oas31/const-multi'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/oas31/const-multi'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PostOas31ConstMultiBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.post<'/oas31/const-multi'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PutCombinatorsMixedResponse>>()(
    await rest32.put('/combinators/mixed', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.put<'/combinators/mixed'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.put<'/combinators/mixed'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PutCombinatorsMixedBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.put<'/combinators/mixed'>>[1]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PatchUsersByIdResponse>>()(
    await rest32.patch('/users/{id}', null as never),
  ) satisfies true;
  exact<AsGenerated<Rest32.PatchUsersByIdQuery> | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.patch<'/users/{id}'>>[1]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PatchUsersByIdParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.patch<'/users/{id}'>>[1]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.patch<'/users/{id}'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest32.PatchUsersByIdBody> | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.patch<'/users/{id}'>>[1]
    >['body'],
  ) satisfies true;
  exact<unknown>()(await rest32.delete('/users/{id}', null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.delete<'/users/{id}'>>[1]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Rest32.DeleteUsersByIdParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.delete<'/users/{id}'>>[1]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.delete<'/users/{id}'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest32.QueryOas32QuerySearchResponse>>()(
    await rest32.query('/oas32/query-search', null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.query<'/oas32/query-search'>>[1]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.query<'/oas32/query-search'>>[1]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rest32.QueryOas32QuerySearchBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rest32.query<'/oas32/query-search'>>[1]
    >['body'],
  ) satisfies true;

  // openapi-3.2-complete.rpc.ts
  exact<AsGenerated<Rpc32.GetAllPrimitivesResponse>>()(
    await rpc32.getAllPrimitives(null as never),
  ) satisfies true;
  exact<AsGenerated<Rpc32.GetAllPrimitivesQuery>>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.getAllPrimitives>[0]>['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.getAllPrimitives>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.GetUsersByIdResponse>>()(
    await rpc32.getUsersById(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.getUsersById>[0]>['query'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.GetUsersByIdParams>>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.getUsersById>[0]>['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.getUsersById>[0]>['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.GetNestedResourceResponse>>()(
    await rpc32.getNestedResource(null as never),
  ) satisfies true;
  exact<AsGenerated<Rpc32.GetNestedResourceQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.getNestedResource>[0]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.GetNestedResourceParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.getNestedResource>[0]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.getNestedResource>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.GetEdgeDeepResponse>>()(
    await rpc32.getEdgeDeep(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.getEdgeDeep>[0]>['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.getEdgeDeep>[0]>['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.GetEdgeCommentsResponse>>()(
    await rpc32.getEdgeComments(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.getEdgeComments>[0]>['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.getEdgeComments>[0]>['header'],
  ) satisfies true;
  exact<unknown>()(await rpc32.getEdgeNoContent(null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.getEdgeNoContent>[0]>['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.getEdgeNoContent>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.GetEdgeOptionalAllResponse>>()(
    await rpc32.getEdgeOptionalAll(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.getEdgeOptionalAll>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.getEdgeOptionalAll>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.GetEdgeRequiredQueryResponse>>()(
    await rpc32.getEdgeRequiredQuery(null as never),
  ) satisfies true;
  exact<AsGenerated<Rpc32.GetEdgeRequiredQueryQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.getEdgeRequiredQuery>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.getEdgeRequiredQuery>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.GetEdgeTreeResponse>>()(
    await rpc32.getEdgeTree(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.getEdgeTree>[0]>['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.getEdgeTree>[0]>['header'],
  ) satisfies true;
  exact<unknown>()(await rpc32.getEdgeHeader(null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.getEdgeHeader>[0]>['query'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.GetEdgeHeaderHeader>>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.getEdgeHeader>[0]>['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.GetOas32QuerystringResponse>>()(
    await rpc32.getOas32Querystring(null as never),
  ) satisfies true;
  exact<AsGenerated<Rpc32.GetOas32QuerystringQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.getOas32Querystring>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.getOas32Querystring>[0]
    >['header'],
  ) satisfies true;
  exact<SseStream<AsGenerated<Rpc32.GetOas32SseResponse>>>()(
    await rpc32.getOas32Sse(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.getOas32Sse>[0]>['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.getOas32Sse>[0]>['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.RootHealthResponse>>()(
    await rpc32.rootHealth(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.rootHealth>[0]>['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.rootHealth>[0]>['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.CreatePrimitivePayloadResponse>>()(
    await rpc32.createPrimitivePayload(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.createPrimitivePayload>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.createPrimitivePayload>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.CreatePrimitivePayloadBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.createPrimitivePayload>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.PostCombinatorsOneOfResponse>>()(
    await rpc32.postCombinatorsOneOf(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.postCombinatorsOneOf>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.postCombinatorsOneOf>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.PostCombinatorsOneOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.postCombinatorsOneOf>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.PostCombinatorsAnyOfResponse>>()(
    await rpc32.postCombinatorsAnyOf(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.postCombinatorsAnyOf>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.postCombinatorsAnyOf>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.PostCombinatorsAnyOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.postCombinatorsAnyOf>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.PostCombinatorsAllOfResponse>>()(
    await rpc32.postCombinatorsAllOf(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.postCombinatorsAllOf>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.postCombinatorsAllOf>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.PostCombinatorsAllOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.postCombinatorsAllOf>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.PostContentUploadResponse>>()(
    await rpc32.postContentUpload(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.postContentUpload>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.postContentUpload>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.PostContentUploadBody>>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.postContentUpload>[0]>['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.PostContentFormResponse>>()(
    await rpc32.postContentForm(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.postContentForm>[0]>['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.postContentForm>[0]>['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.PostContentFormBody>>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.postContentForm>[0]>['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.PostContentMultiBodyResponse>>()(
    await rpc32.postContentMultiBody(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.postContentMultiBody>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.postContentMultiBody>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.PostContentMultiBodyBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.postContentMultiBody>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.PostContentCreateUserResponse>>()(
    await rpc32.postContentCreateUser(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.postContentCreateUser>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.postContentCreateUser>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.PostContentCreateUserBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.postContentCreateUser>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.PostEdgeStarContentResponse>>()(
    await rpc32.postEdgeStarContent(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.postEdgeStarContent>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.postEdgeStarContent>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.PostEdgeStarContentBody> | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.postEdgeStarContent>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.PostEdgeDuplicateOneofResponse>>()(
    await rpc32.postEdgeDuplicateOneof(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.postEdgeDuplicateOneof>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.postEdgeDuplicateOneof>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.PostEdgeDuplicateOneofBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.postEdgeDuplicateOneof>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.PostEdgeReadWriteResponse>>()(
    await rpc32.postEdgeReadWrite(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.postEdgeReadWrite>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.postEdgeReadWrite>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.PostEdgeReadWriteBody>>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.postEdgeReadWrite>[0]>['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.PostOas31ConstMultiResponse>>()(
    await rpc32.postOas31ConstMulti(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.postOas31ConstMulti>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.postOas31ConstMulti>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.PostOas31ConstMultiBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.postOas31ConstMulti>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.PutCombinatorsMixedResponse>>()(
    await rpc32.putCombinatorsMixed(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.putCombinatorsMixed>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.putCombinatorsMixed>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.PutCombinatorsMixedBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.putCombinatorsMixed>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.PatchUsersByIdResponse>>()(
    await rpc32.patchUsersById(null as never),
  ) satisfies true;
  exact<AsGenerated<Rpc32.PatchUsersByIdQuery> | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.patchUsersById>[0]>['query'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.PatchUsersByIdParams>>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.patchUsersById>[0]>['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.patchUsersById>[0]>['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.PatchUsersByIdBody> | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.patchUsersById>[0]>['body'],
  ) satisfies true;
  exact<unknown>()(await rpc32.deleteUsersById(null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.deleteUsersById>[0]>['query'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.DeleteUsersByIdParams>>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.deleteUsersById>[0]>['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.deleteUsersById>[0]>['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.SearchUsersQueryResponse>>()(
    await rpc32.searchUsersQuery(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.searchUsersQuery>[0]>['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof rpc32.searchUsersQuery>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Rpc32.SearchUsersQueryBody>>()(
    null as unknown as NonNullable<Parameters<typeof rpc32.searchUsersQuery>[0]>['body'],
  ) satisfies true;

  // openapi-3.2-complete.rpc-group.ts
  exact<AsGenerated<Group32.GetPrimitivesAllResponse>>()(
    await group32.primitives.getPrimitivesAll(null as never),
  ) satisfies true;
  exact<AsGenerated<Group32.GetPrimitivesAllQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.primitives.getPrimitivesAll>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.primitives.getPrimitivesAll>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group32.PostPrimitivesAllResponse>>()(
    await group32.primitives.postPrimitivesAll(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.primitives.postPrimitivesAll>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.primitives.postPrimitivesAll>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group32.PostPrimitivesAllBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.primitives.postPrimitivesAll>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group32.GetUsersByIdResponse>>()(
    await group32.refs.getUsersById(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.refs.getUsersById>[0]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Group32.GetUsersByIdParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.refs.getUsersById>[0]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.refs.getUsersById>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group32.PostContentCreateUserResponse>>()(
    await group32.refs.postContentCreateUser(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.refs.postContentCreateUser>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.refs.postContentCreateUser>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group32.PostContentCreateUserBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.refs.postContentCreateUser>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group32.PatchUsersByIdResponse>>()(
    await group32.refs.patchUsersById(null as never),
  ) satisfies true;
  exact<AsGenerated<Group32.PatchUsersByIdQuery> | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.refs.patchUsersById>[0]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Group32.PatchUsersByIdParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.refs.patchUsersById>[0]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.refs.patchUsersById>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group32.PatchUsersByIdBody> | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.refs.patchUsersById>[0]
    >['body'],
  ) satisfies true;
  exact<unknown>()(await group32.refs.deleteUsersById(null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.refs.deleteUsersById>[0]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Group32.DeleteUsersByIdParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.refs.deleteUsersById>[0]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.refs.deleteUsersById>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group32.GetUsersByUserIdPostsByPostIdResponse>>()(
    await group32.edge.getUsersByUserIdPostsByPostId(null as never),
  ) satisfies true;
  exact<AsGenerated<Group32.GetUsersByUserIdPostsByPostIdQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.edge.getUsersByUserIdPostsByPostId>[0]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Group32.GetUsersByUserIdPostsByPostIdParams>>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.edge.getUsersByUserIdPostsByPostId>[0]
    >['params'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.edge.getUsersByUserIdPostsByPostId>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group32.GetEdgeDeepResponse>>()(
    await group32.edge.getEdgeDeep(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.edge.getEdgeDeep>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.edge.getEdgeDeep>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group32.GetEdgeCommentsResponse>>()(
    await group32.edge.getEdgeComments(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.edge.getEdgeComments>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.edge.getEdgeComments>[0]
    >['header'],
  ) satisfies true;
  exact<unknown>()(await group32.edge.getEdgeNoContent(null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.edge.getEdgeNoContent>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.edge.getEdgeNoContent>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group32.GetEdgeOptionalAllResponse>>()(
    await group32.edge.getEdgeOptionalAll(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.edge.getEdgeOptionalAll>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.edge.getEdgeOptionalAll>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group32.GetEdgeRequiredQueryResponse>>()(
    await group32.edge.getEdgeRequiredQuery(null as never),
  ) satisfies true;
  exact<AsGenerated<Group32.GetEdgeRequiredQueryQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.edge.getEdgeRequiredQuery>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.edge.getEdgeRequiredQuery>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group32.GetEdgeTreeResponse>>()(
    await group32.edge.getEdgeTree(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.edge.getEdgeTree>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.edge.getEdgeTree>[0]
    >['header'],
  ) satisfies true;
  exact<unknown>()(await group32.edge.getEdgeHeader(null as never)) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.edge.getEdgeHeader>[0]
    >['query'],
  ) satisfies true;
  exact<AsGenerated<Group32.GetEdgeHeaderHeader>>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.edge.getEdgeHeader>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group32.GetEdgeEmptyPathResponse>>()(
    await group32.edge.getEdgeEmptyPath(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.edge.getEdgeEmptyPath>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.edge.getEdgeEmptyPath>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group32.PostEdgeStarContentResponse>>()(
    await group32.edge.postEdgeStarContent(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.edge.postEdgeStarContent>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.edge.postEdgeStarContent>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group32.PostEdgeStarContentBody> | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.edge.postEdgeStarContent>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group32.PostEdgeDuplicateOneofResponse>>()(
    await group32.edge.postEdgeDuplicateOneof(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.edge.postEdgeDuplicateOneof>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.edge.postEdgeDuplicateOneof>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group32.PostEdgeDuplicateOneofBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.edge.postEdgeDuplicateOneof>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group32.PostEdgeReadWriteResponse>>()(
    await group32.edge.postEdgeReadWrite(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.edge.postEdgeReadWrite>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.edge.postEdgeReadWrite>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group32.PostEdgeReadWriteBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.edge.postEdgeReadWrite>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group32.GetOas32QuerystringResponse>>()(
    await group32.oas_32.getOas32Querystring(null as never),
  ) satisfies true;
  exact<AsGenerated<Group32.GetOas32QuerystringQuery>>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.oas_32.getOas32Querystring>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.oas_32.getOas32Querystring>[0]
    >['header'],
  ) satisfies true;
  exact<SseStream<AsGenerated<Group32.GetOas32SseResponse>>>()(
    await group32.oas_32.getOas32Sse(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.oas_32.getOas32Sse>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.oas_32.getOas32Sse>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group32.QueryOas32QuerySearchResponse>>()(
    await group32.oas_32.queryOas32QuerySearch(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.oas_32.queryOas32QuerySearch>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.oas_32.queryOas32QuerySearch>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group32.QueryOas32QuerySearchBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.oas_32.queryOas32QuerySearch>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group32.PostCombinatorsOneOfResponse>>()(
    await group32.combinators.postCombinatorsOneOf(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.combinators.postCombinatorsOneOf>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.combinators.postCombinatorsOneOf>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group32.PostCombinatorsOneOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.combinators.postCombinatorsOneOf>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group32.PostCombinatorsAnyOfResponse>>()(
    await group32.combinators.postCombinatorsAnyOf(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.combinators.postCombinatorsAnyOf>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.combinators.postCombinatorsAnyOf>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group32.PostCombinatorsAnyOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.combinators.postCombinatorsAnyOf>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group32.PostCombinatorsAllOfResponse>>()(
    await group32.combinators.postCombinatorsAllOf(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.combinators.postCombinatorsAllOf>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.combinators.postCombinatorsAllOf>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group32.PostCombinatorsAllOfBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.combinators.postCombinatorsAllOf>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group32.PostEdgeDuplicateOneofResponse>>()(
    await group32.combinators.postEdgeDuplicateOneof(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.combinators.postEdgeDuplicateOneof>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.combinators.postEdgeDuplicateOneof>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group32.PostEdgeDuplicateOneofBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.combinators.postEdgeDuplicateOneof>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group32.PutCombinatorsMixedResponse>>()(
    await group32.combinators.putCombinatorsMixed(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.combinators.putCombinatorsMixed>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.combinators.putCombinatorsMixed>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group32.PutCombinatorsMixedBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.combinators.putCombinatorsMixed>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group32.PostContentUploadResponse>>()(
    await group32.content.postContentUpload(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.content.postContentUpload>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.content.postContentUpload>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group32.PostContentUploadBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.content.postContentUpload>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group32.PostContentFormResponse>>()(
    await group32.content.postContentForm(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.content.postContentForm>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.content.postContentForm>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group32.PostContentFormBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.content.postContentForm>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group32.PostContentMultiBodyResponse>>()(
    await group32.content.postContentMultiBody(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.content.postContentMultiBody>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.content.postContentMultiBody>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group32.PostContentMultiBodyBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.content.postContentMultiBody>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group32.PostContentCreateUserResponse>>()(
    await group32.content.postContentCreateUser(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.content.postContentCreateUser>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.content.postContentCreateUser>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group32.PostContentCreateUserBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.content.postContentCreateUser>[0]
    >['body'],
  ) satisfies true;
  exact<AsGenerated<Group32.PostOas31ConstMultiResponse>>()(
    await group32.oas_31.postOas31ConstMulti(null as never),
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.oas_31.postOas31ConstMulti>[0]
    >['query'],
  ) satisfies true;
  exact<object | undefined>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.oas_31.postOas31ConstMulti>[0]
    >['header'],
  ) satisfies true;
  exact<AsGenerated<Group32.PostOas31ConstMultiBody>>()(
    null as unknown as NonNullable<
      Parameters<typeof group32.oas_31.postOas31ConstMulti>[0]
    >['body'],
  ) satisfies true;

  // @ts-expect-error 没有这条路径
  rest30.get('/missing');

  // @ts-expect-error OpenAPI 3.0 没有 QUERY
  rest30.query;

  // @ts-expect-error OpenAPI 3.0 没有这条路径
  rest30.get('/oas32/sse');

  // @ts-expect-error 缺少 path 参数
  rest32.get('/users/{id}');

  const user = await rest32.get('/users/{id}', { params: { id: '1' } });
  user.id satisfies string;
  user.name satisfies string;

  // @ts-expect-error 普通 JSON 响应不能按事件流遍历
  for await (const item of user) {
    item;
  }

  const events = await rest32.get('/oas32/sse');
  events.on('message', (data, message) => {
    data.text satisfies string;
    message.event satisfies 'message';
  });
  events.on('done', (data) => {
    data satisfies string;
  });
  // @ts-expect-error 没有这个事件名
  events.on('missing', () => {});

  for await (const event of events) {
    if (event.event === 'message') {
      event.data.text satisfies string;
    } else {
      event.event satisfies 'done';
      event.data satisfies string;
    }
    event.id satisfies string | null | undefined;

    // @ts-expect-error data 不是 number
    event.data satisfies number;
  }

  // @ts-expect-error 事件流本身没有 event 字段
  events.event;

  const rpcEvents = await rpc32.getOas32Sse();
  rpcEvents.on('message', (data) => {
    data.text satisfies string;
  });
  for await (const event of rpcEvents) {
    if (event.event === 'message') {
      event.data.text satisfies string;
    } else {
      event.data satisfies string;
    }
  }

  // @ts-expect-error 事件流本身没有 event 字段
  rpcEvents.event;

  // @ts-expect-error 没有这个方法
  rpc32.missingMethod();

  // @ts-expect-error OpenAPI 3.0 的分组客户端没有 oas_32
  group30.oas_32;
}

export type NumberInputs = [
  Assert<
    Equal<
      Loose30.GetPrimitivesAllQuery['page'],
      number | OpenapiString.Number | undefined
    >
  >,
  Assert<Equal<Rest30.GetPrimitivesAllQuery['page'], number | undefined>>,
];
