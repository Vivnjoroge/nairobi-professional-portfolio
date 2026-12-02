import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dataDir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'data');
async function read(name) {
  return JSON.parse(await fs.readFile(path.join(dataDir, `${name}.json`), 'utf8'));
}
async function write(name, value) {
  await fs.writeFile(path.join(dataDir, `${name}.json`), JSON.stringify(value, null, 2), 'utf8');
}
export const repository = { read, write };
