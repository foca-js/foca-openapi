import { ConsoleApp } from '@aomex/console';
import { openapi } from '@aomex/openapi-generator';
import { Logger } from '@aomex/logger';
import { WebApp } from '@aomex/web';

const webApp = new WebApp({
  logger: new Logger(),
  language: { mode: 'fixed', language: 'zh-CN' },
  proxyIP: {
    mode: 'detect',
  },
});

const app = new ConsoleApp({
  language: 'zh-CN',
  logger: new Logger(),
  mount: [
    openapi({
      app: webApp,
      commandName: 'openapi-json',
      routers: ['./routers'],
      saveToFile: './openapi.json',
      docs: {
        openapi: '3.2.1',
        info: {
          version: '0.0.0',
        },
      },
    }),
    openapi({
      app: webApp,
      commandName: 'openapi-yaml',
      routers: ['./routers'],
      saveToFile: './openapi.yaml',
      docs: {
        openapi: '3.2.1',
        info: {
          version: '0.0.0',
        },
      },
    }),
  ],
});

await app.run();
