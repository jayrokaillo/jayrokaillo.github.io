// Confere o site gerado em dist/: páginas, imagens e âncoras. Com --externos, também os outros sites.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('../dist/', import.meta.url));
const site = 'https://jayrokaillo.github.io';
const paginas = readdirSync(raiz, { recursive: true }).filter((f) => f.endsWith('.html'));
const html = new Map(paginas.map((f) => [join(raiz, f), readFileSync(join(raiz, f), 'utf8')]));
const erros = [];
// O link do convite leva o telefone, que não pode aparecer em log.
const semTelefone = (url) => url.replace(/\d{8,}/g, '[telefone]');
const externos = new Set();
let conferidos = 0;

for (const [arquivo, texto] of html) {
  const nome = arquivo.slice(raiz.length);
  const alvos = [...texto.matchAll(/\s(?:href|src|content|srcset|action)="([^"]+)"/g)]
    .flatMap(([atributo, v]) => (atributo.trim().startsWith('srcset') ? v.split(/,\s+/).map((s) => s.split(' ')[0]) : [v]))
    .map((v) => v.replace(/^0;\s*url=/, '').replaceAll('&amp;', '&'))
    .filter((v) => /^(https?:|\/|#(?![0-9a-f]{6}$))/.test(v)); // #0f1d30 é cor, não âncora
  for (const alvo of alvos) {
    const url = new URL(alvo, `${site}/${nome.replace(/index\.html$/, '')}`);
    if (url.origin !== site) {
      externos.add(url.href);
      continue;
    }
    conferidos++;
    let destino = join(raiz, decodeURIComponent(url.pathname));
    if (existsSync(destino) && statSync(destino).isDirectory()) destino = join(destino, 'index.html');
    if (!existsSync(destino)) erros.push(`${nome}: ${alvo} não existe`);
    else if (url.hash && !html.get(destino)?.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`))
      erros.push(`${nome}: ${alvo} aponta para uma âncora que não existe`);
  }
}

if (process.argv.includes('--externos')) {
  await Promise.all(
    [...externos].map(async (url) => {
      const r = await fetch(url, { signal: AbortSignal.timeout(20000) }).catch((e) => ({ ok: false, status: e.message }));
      console.log(`${r.status} ${semTelefone(url)}`);
      if (!r.ok) erros.push(`${semTelefone(url)}: ${r.status}`);
    }),
  );
}
console.log(`${html.size} páginas, ${conferidos} links internos, ${externos.size} externos`);
if (erros.length) {
  console.error(erros.join('\n'));
  process.exit(1);
}
