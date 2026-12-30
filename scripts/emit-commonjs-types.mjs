import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));

for (const file of readdirSync(dist, { recursive: true }).filter(path => path.endsWith('.d.ts'))) {
  const source = readFileSync(join(dist, file), 'utf8');
  const commonjs = source
    .replace(/(['"])(\.{1,2}\/[^'"]+)\.js\1/g, '$1$2.cjs$1')
    .replace(/^(import type [^;]+ from ['"][^.'"][^'"]*['"]);$/gm, '$1 with { "resolution-mode": "import" };');
  writeFileSync(join(dist, file.replace(/\.d\.ts$/, '.d.cts')), commonjs);
}
