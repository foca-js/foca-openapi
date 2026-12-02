import { createParser, type EventSourceMessage } from 'eventsource-parser';

/** 解析后的一条 SSE 事件。`data` 为对象、数组或 null 时已按 JSON 解析 */
export type SseEvent = {
  event: string;
  data: unknown;
  id?: string;
  retry?: number;
};

export type SseChunkTask = {
  abort?: () => void;
  onChunkReceived?: (callback: (result: { data: ArrayBuffer }) => void) => void;
  offChunkReceived?: (callback: (result: { data: ArrayBuffer }) => void) => void;
};

export const unsupportedSseError = () => new Error('当前环境无法读取 SSE 流');

const isEventStreamType = (value: string) =>
  value.split(';')[0]?.trim().toLowerCase() === 'text/event-stream';

/** 响应里有 `text/event-stream` 时按 SSE 读取 */
export const hasEventStream = (responseTypes: string[]) =>
  responseTypes.some(isEventStreamType);

const decodeData = (data: string): unknown => {
  const trimmed = data.trim();
  if (trimmed === 'null') return null;
  if (!trimmed.startsWith('{') && !trimmed.startsWith('[')) return data;
  try {
    return JSON.parse(trimmed);
  } catch {
    return data;
  }
};

const toSseEvent = (event: EventSourceMessage, retry: number | undefined): SseEvent => {
  const message: SseEvent = {
    event: event.event ?? 'message',
    data: decodeData(event.data),
  };
  if (event.id !== undefined) message.id = event.id;
  if (retry !== undefined) message.retry = retry;
  return message;
};

class Mailbox<T> {
  private items: T[] = [];
  private waiting: ((result: IteratorResult<T>) => void) | undefined;
  private failing: ((error: unknown) => void) | undefined;
  private closed = false;
  private failure: unknown;

  get settled() {
    return this.closed;
  }

  push(item: T) {
    if (this.closed) return;
    this.items.push(item);
    this.flush();
  }

  finish(error?: unknown) {
    if (this.closed) return;
    this.closed = true;
    this.failure = error;
    this.flush();
  }

  next(): Promise<IteratorResult<T>> {
    return new Promise((resolve, reject) => {
      this.waiting = resolve;
      this.failing = reject;
      this.flush();
    });
  }

  private flush() {
    if (!this.waiting) return;
    const item = this.items.shift();
    if (item !== undefined) {
      const resolve = this.waiting;
      this.waiting = undefined;
      this.failing = undefined;
      resolve({ value: item, done: false });
      return;
    }
    if (!this.closed) return;
    const resolve = this.waiting;
    const reject = this.failing;
    this.waiting = undefined;
    this.failing = undefined;
    if (this.failure) reject?.(this.failure);
    else resolve({ value: undefined, done: true });
  }
}

/** 把文本或字节分块解析成 SSE 事件 */
export async function* parseEventStream(
  chunks: AsyncIterable<Uint8Array | string>,
): AsyncGenerator<SseEvent> {
  const mailbox = new Mailbox<SseEvent>();
  const decoder = new TextDecoder();
  let retry: number | undefined;
  const parser = createParser({
    onRetry(value) {
      retry = value;
    },
    onEvent(event) {
      const current = retry;
      retry = undefined;
      mailbox.push(toSseEvent(event, current));
    },
  });

  const iterator = chunks[Symbol.asyncIterator]();
  const consuming = (async () => {
    try {
      while (true) {
        const next = await iterator.next();
        if (next.done) break;
        const chunk = next.value;
        parser.feed(
          typeof chunk === 'string' ? chunk : decoder.decode(chunk, { stream: true }),
        );
      }
      const tail = decoder.decode();
      if (tail) parser.feed(tail);
      parser.reset({ consume: true });
      mailbox.finish();
    } catch (error) {
      mailbox.finish(error);
    }
  })();

  try {
    while (true) {
      const next = await mailbox.next();
      if (next.done) return;
      yield next.value;
    }
  } finally {
    await iterator.return?.();
    await consuming.catch(() => undefined);
  }
}

const isReadableStream = (source: unknown): source is ReadableStream<Uint8Array> =>
  !!source && typeof (source as ReadableStream<Uint8Array>).getReader === 'function';

const isAsyncIterable = (source: unknown): source is AsyncIterable<Uint8Array | string> =>
  !!source &&
  typeof (source as AsyncIterable<Uint8Array | string>)[Symbol.asyncIterator] ===
    'function';

/** fetch 的 `ReadableStream`，或 Node / axios 的可读流 */
export const chunksFrom = (source: unknown): AsyncIterable<Uint8Array | string> => {
  if (isReadableStream(source)) {
    const stream = source;
    return {
      [Symbol.asyncIterator]() {
        const reader = stream.getReader();
        return {
          async next() {
            const { done, value } = await reader.read();
            if (done) return { value: undefined, done: true };
            return { value, done: false };
          },
          async return() {
            await reader.cancel().catch(() => undefined);
            return { value: undefined, done: true };
          },
        };
      },
    };
  }
  if (isAsyncIterable(source)) return source;
  throw unsupportedSseError();
};

/** 小程序分块回调。任务上没有 `onChunkReceived` 时直接失败 */
export const eventsFromChunkTask = (task: SseChunkTask, done: Promise<void>) => {
  const onChunk = task.onChunkReceived;
  if (typeof onChunk !== 'function') {
    task.abort?.();
    throw unsupportedSseError();
  }

  const chunks = new Mailbox<Uint8Array>();
  const handle = (result: { data: ArrayBuffer }) => {
    chunks.push(new Uint8Array(result.data));
  };
  onChunk(handle);
  done.then(
    () => chunks.finish(),
    (error: unknown) => chunks.finish(error),
  );

  return parseEventStream({
    [Symbol.asyncIterator]() {
      return {
        next: () => chunks.next(),
        async return() {
          if (!chunks.settled) task.abort?.();
          task.offChunkReceived?.(handle);
          chunks.finish();
          return { value: undefined, done: true };
        },
      };
    },
  });
};
