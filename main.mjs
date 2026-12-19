import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

export function dedupe(text) {
  if (!text) return '';
  const lines = text.split(/\r?\n/);
  // A final line terminator is distinct from a trailing blank record.
  if (lines.at(-1) === '') lines.pop();
  if (lines.at(-1) === '') lines.pop();
  const header = lines.shift();
  return [header, ...new Set(lines)].join('\n') + '\n';
}

export function processFiles(input, output) {
  for (const name of readdirSync(input, { withFileTypes: true })) {
    if (!name.isFile() || !name.name.endsWith('.in')) continue;
    const data = readFileSync(join(input, name.name), 'utf8');
    writeFileSync(join(output, name.name.slice(0, -3) + '.out'), dedupe(data));
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  processFiles('/input', '/output');
}
