import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { dedupe, processFiles } from './main.mjs';

const cases = [
  ['', ''],
  ['h', 'h\n'],
  ['h\nh\nh', 'h\nh\n'],
  ['h\na\nb\na\nc\nb', 'h\na\nb\nc\n'],
  ['h\r\n1\r\n1\r\n', 'h\n1\n'],
  ['h\n01\n1\n01\n\n', 'h\n01\n1\n'],
  ['h\nа\n а\nа', 'h\nа\n а\n'],
  ['h\n\na\n\nb', 'h\n\na\nb\n'],
  ['h\n"a,b"\n"a,b"', 'h\n"a,b"\n'],
  ['h\n' + 'v\n'.repeat(100000), 'h\nv\n'],
];
for (const [source, expected] of cases) assert.equal(dedupe(source), expected);

const dir = mkdtempSync(join(tmpdir(), 'dedupe-'));
try {
  writeFileSync(join(dir,'a.in'), 'id\n01\n01');
  writeFileSync(join(dir,'b.in'), 'id\n02');
  writeFileSync(join(dir,'skip.txt'), 'ignored');
  processFiles(dir, dir);
  assert.deepEqual(readdirSync(dir).sort(), ['a.in','a.out','b.in','b.out','skip.txt']);
  assert.equal(readFileSync(join(dir,'a.out'),'utf8'), 'id\n01\n');
  assert.equal(readFileSync(join(dir,'b.out'),'utf8'), 'id\n02\n');
} finally {
  rmSync(dir, {recursive:true, force:true});
}
console.log('10 deduplication cases and a directory test passed');
