import { Readable } from 'node:stream';
import { expect, test } from 'vitest';
import { chunksFrom, parseEventStream, type SseEvent } from '../../src/lib/sse';

const collect = async (events: AsyncIterable<SseEvent>) => {
  const list: SseEvent[] = [];
  for await (const event of events) list.push(event);
  return list;
};

const bytes = (text: string) => new TextEncoder().encode(text);

test('分块、多行 data、JSON 和注释', async () => {
  async function* chunks() {
    yield bytes('event: update\ndata: {"n":');
    yield bytes('1}\nid: 7\n\n: ping\n\ndata: hello\n\ndata: null\n\ndata: {oops\n\n');
  }

  await expect(collect(parseEventStream(chunks()))).resolves.toEqual([
    { event: 'update', data: { n: 1 }, id: '7' },
    { event: 'message', data: 'hello' },
    { event: 'message', data: null },
    { event: 'message', data: '{oops' },
  ]);
});

test('retry 只挂在带有该字段的事件上', async () => {
  const events = await collect(
    parseEventStream(Readable.from([bytes('retry: 1500\ndata: ping\n\ndata: next\n\n')])),
  );

  expect(events).toEqual([
    { event: 'message', data: 'ping', retry: 1500 },
    { event: 'message', data: 'next' },
  ]);
});

test('没有可读流时失败', () => {
  expect(() => chunksFrom('whole-body')).toThrow('当前环境无法读取 SSE 流');
});
