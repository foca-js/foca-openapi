import { readFile } from 'fs/promises';
import path from 'node:path';
import YAML from 'yaml';
import type { OpenapiClientConfig } from '../define-config';
import axios from 'foca-axios';
import { withPaths, type OpenapiV3Document } from './openapi-document';

export const pathToOpenapi = async (
  uri: string,
  onLoaded?: OpenapiClientConfig['onDocumentLoaded'],
): Promise<OpenapiV3Document> => {
  let originContent: string;
  if (uri.startsWith('http:') || uri.startsWith('https:')) {
    // 使用fetch时会出现偶发性错误：`connect ECONNREFUSED 0.0.0.0:443`
    originContent = await axios.get(uri, { responseType: 'text' });
  } else {
    originContent = await readFile(path.resolve(uri), 'utf8');
  }

  let document: unknown;
  try {
    document = JSON.parse(originContent);
  } catch {
    document = YAML.parse(originContent);
  }

  if (!document || typeof document !== 'object') {
    throw new Error(`Invalid OpenAPI document: ${uri}`);
  }

  const normalized = withPaths(document);
  const next = onLoaded?.(normalized);
  return next ? withPaths(next) : normalized;
};
