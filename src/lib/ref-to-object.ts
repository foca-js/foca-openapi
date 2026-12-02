import type { OpenapiV3Document } from './openapi-document';

export const refToObject = <T>(docs: OpenapiV3Document, data: T): T => {
  if (data && typeof data === 'object' && '$ref' in data && data.$ref) {
    const target = String(data.$ref)
      .split('/')
      .reduce<any>((carry, pathName) => {
        if (pathName === '#') return carry;
        return carry[pathName] || carry[decodeURIComponent(pathName)];
      }, docs);
    return target as T;
  }
  return data;
};
