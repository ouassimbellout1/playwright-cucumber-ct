#!/usr/bin/env node

import { resolve } from 'node:path';
import { createServer } from 'vite';

function readOption(name: string, fallback: string): string {
  const args = process.argv.slice(2);
  const prefix = `--${name}=`;
  const inlineValue = args.find((argument) => argument.startsWith(prefix));
  if (inlineValue) {
    return inlineValue.slice(prefix.length);
  }

  const optionIndex = args.indexOf(`--${name}`);
  return optionIndex >= 0 ? args[optionIndex + 1] ?? fallback : fallback;
}

async function startServer(): Promise<void> {
  const rootDirectory = resolve(process.cwd(), readOption('root', '.'));
  const host = readOption('host', '127.0.0.1');
  const allowedHost = readOption('allowed-host', '');
  const server = await createServer({
    configFile: false,
    root: rootDirectory,
    server: {
      host,
      ...(allowedHost ? { allowedHosts: [allowedHost] } : {}),
      fs: { allow: [rootDirectory] },
    },
  });

  await server.listen();
  server.printUrls();

  const closeServer = async (): Promise<void> => {
    await server.close();
    process.exit(0);
  };

  process.once('SIGINT', () => void closeServer());
  process.once('SIGTERM', () => void closeServer());
}

startServer().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
