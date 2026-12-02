import { createParser, type EventSourceMessage } from 'eventsource-parser';

/** 解析后的一条 SSE 事件。`data` 为对象、数组或 null 时已按 JSON 解析 */
export type SseEvent = {
  event: string;
  data: unknown;
  id?: string;
  retry?: number;
};

type SseListener<
  E extends { event: string; data: unknown },
  N extends E['event'] & string,
> = (data: Extract<E, { event: N }>['data'], message: Extract<E, { event: N }>) => void;

/**
 * SSE 流：可 `for await`，也可用 `on(event, listener)` 按事件名订阅。
 * `error` / `close` 表示流本身的失败与结束。
 */
export interface SseStream<
  E extends { event: string; data: unknown } = SseEvent,
> extends AsyncIterable<E> {
  on<N extends E['event'] & string>(event: N, listener: SseListener<E, N>): this;
  on(event: 'error', listener: (error: unknown) => void): this;
  on(event: 'close', listener: () => void): this;
  off<N extends E['event'] & string>(event: N, listener: SseListener<E, N>): this;
  off(event: 'error', listener: (error: unknown) => void): this;
  off(event: 'close', listener: () => void): this;
}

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

type AnyListener = (...args: never[]) => void;

class SseStreamImpl<E extends SseEvent = SseEvent> implements SseStream<E> {
  private readonly listeners = new Map<string, Set<AnyListener>>();
  private readonly mailboxes = new Set<Mailbox<E>>();
  private started = false;
  private stopped = false;
  private iterator: AsyncIterator<Uint8Array | string> | undefined;

  constructor(private readonly chunks: AsyncIterable<Uint8Array | string>) {}

  on(event: string, listener: AnyListener): this {
    let set = this.listeners.get(event);
    if (!set) {
      set = new Set();
      this.listeners.set(event, set);
    }
    set.add(listener);
    this.ensureStarted();
    return this;
  }

  off(event: string, listener: AnyListener): this {
    const set = this.listeners.get(event);
    if (!set) return this;
    set.delete(listener);
    if (!set.size) this.listeners.delete(event);
    this.maybeStop();
    return this;
  }

  [Symbol.asyncIterator](): AsyncIterator<E> {
    const mailbox = new Mailbox<E>();
    this.mailboxes.add(mailbox);
    this.ensureStarted();
    return {
      next: () => mailbox.next(),
      return: async () => {
        this.mailboxes.delete(mailbox);
        mailbox.finish();
        this.maybeStop();
        return { value: undefined, done: true };
      },
    };
  }

  private hasConsumers() {
    if (this.mailboxes.size) return true;
    for (const set of this.listeners.values()) {
      if (set.size) return true;
    }
    return false;
  }

  private ensureStarted() {
    if (this.started || this.stopped) return;
    this.started = true;
    this.iterator = this.chunks[Symbol.asyncIterator]();
    void this.pump();
  }

  private maybeStop() {
    if (!this.started || this.stopped || this.hasConsumers()) return;
    this.stopped = true;
    void this.iterator?.return?.();
  }

  private emit(event: string, ...args: unknown[]) {
    const set = this.listeners.get(event);
    if (!set) return;
    for (const listener of [...set]) {
      (listener as (...values: unknown[]) => void)(...args);
    }
  }

  private publish(message: E) {
    this.emit(message.event, message.data, message);
    for (const mailbox of this.mailboxes) mailbox.push(message);
  }

  private finish(error?: unknown) {
    this.stopped = true;
    if (error !== undefined) this.emit('error', error);
    else this.emit('close');
    for (const mailbox of this.mailboxes) mailbox.finish(error);
    this.mailboxes.clear();
  }

  private async pump() {
    const decoder = new TextDecoder();
    let retry: number | undefined;
    const parser = createParser({
      onRetry(value) {
        retry = value;
      },
      onEvent: (event) => {
        const current = retry;
        retry = undefined;
        this.publish(toSseEvent(event, current) as E);
      },
    });

    try {
      const iterator = this.iterator!;
      while (!this.stopped) {
        const next = await iterator.next();
        if (next.done) break;
        const chunk = next.value;
        parser.feed(
          typeof chunk === 'string' ? chunk : decoder.decode(chunk, { stream: true }),
        );
      }
      if (!this.stopped) {
        const tail = decoder.decode();
        if (tail) parser.feed(tail);
        parser.reset({ consume: true });
        this.finish();
      }
    } catch (error) {
      this.finish(error);
    } finally {
      await this.iterator?.return?.().catch(() => undefined);
    }
  }
}

/** 把文本或字节分块解析成可订阅、可迭代的 SSE 流 */
export const parseEventStream = <E extends SseEvent = SseEvent>(
  chunks: AsyncIterable<Uint8Array | string>,
): SseStream<E> => new SseStreamImpl<E>(chunks);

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
