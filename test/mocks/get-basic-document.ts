import type { OpenapiV3Document } from '../../src/lib/openapi-document';

export const getBasicDocument = (
  additional: OpenapiV3Document['paths'] = {},
): OpenapiV3Document => {
  return {
    openapi: '3.0.3',
    paths: {
      ...additional,
    },
    info: {
      title: 'abc',
      version: '0.0.2',
      description: 'No desc',
    },
  };
};
