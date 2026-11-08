import * as fs from 'node:fs/promises';
import * as path from 'node:path';

async function main() {
  const plik = path.join(import.meta.dirname, 'dane', 'tekst.txt');
  const tekst = await fs.readFile(plik);
  console.log(tekst.trim());
}

main().catch((blad) => {
  console.error(`Błąd: ${blad.message}`);
  process.exitCode = 1;
});
