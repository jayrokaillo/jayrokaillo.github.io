import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Livro sem capa, seminário sem tema ou campo com nome errado param o build.
const livros = defineCollection({
  loader: file('src/content/livros.json'),
  schema: ({ image }) =>
    z.strictObject({
      id: z.string(),
      ordem: z.number(),
      titulo: z.string(),
      subtitulo: z.string(),
      capa: image(),
      // Capa sem cenário em volta: aparece inteira, sem corte.
      chapada: z.boolean().default(false),
    }),
});

const seminarios = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/content/seminarios' }),
  schema: z.strictObject({
    ordem: z.number(),
    titulo: z.string(),
    formato: z.enum(['Simpósio', 'Seminário', 'Conferência']),
    publico: z.string(),
    temas: z.array(z.string()).min(1),
    // Livro em que o evento se baseia: aparece ao lado, com link para a Livraria.
    livro: reference('livros').optional(),
  }),
});

export const collections = { livros, seminarios };
