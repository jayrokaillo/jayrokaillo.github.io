// Barra a publicação enquanto houver algo que o pastor ainda não confirmou.
import { readFileSync } from 'node:fs';

const ler = (nome) => JSON.parse(readFileSync(new URL(`../src/dados/${nome}`, import.meta.url), 'utf8'));
const abertas = ler('pendencias.json').filter((p) => !p.resolvida);
const impedem = abertas.filter((p) => p.impedePublicar);
const semWhatsapp = !/^\d{12,13}$/.test(ler('contato.json').whatsapp ?? '');

for (const p of abertas) console.log(`${p.impedePublicar ? 'IMPEDE' : 'aberta'}  ${p.id}: ${p.pergunta}`);
if (semWhatsapp) console.log('IMPEDE  contato.json: falta o WhatsApp com país e DDD, só números');
if (impedem.length || semWhatsapp) {
  console.error('\nO site ainda não pode ser publicado.');
  process.exit(1);
}
console.log('\nPode publicar.');
