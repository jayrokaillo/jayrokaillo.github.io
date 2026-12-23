# Site do Pr. Jayro Kaillo

Site estático feito com [Astro](https://astro.build). Precisa do Node 22 (`nvm use`).

```bash
npm install
npm run dev
```

| Comando | O que faz |
|---|---|
| `npm run build` | Gera o site em `dist/` |
| `npm run preview` | Abre o site gerado |
| `npm run links` | Confere páginas, imagens e âncoras de `dist/`. Com `-- --externos`, também os outros sites |
| `npm run pendencias` | Lista o que falta o pastor confirmar e falha se algo impedir a publicação |

## Onde mudar

- Livros: `src/content/livros.json`, com a capa em `src/assets/capas/`. O `id` é o mesmo endereço do livro na Livraria. Com `naLivraria: false`, o livro só aparece ao lado do evento dele, sem link.
- Seminários: um arquivo por evento em `src/content/seminarios/`.
- WhatsApp e e-mail: `src/dados/contato.json`.
- Biografia: `src/pages/sobre.astro`.
- `img/` guarda cartazes, fotos e um vídeo do site antigo. Nada ali vai para o site.
- Perguntas ao pastor: `src/dados/pendencias.json`. Marque `resolvida` quando ele responder.

## Publicação

Todo PR confere se o site gera e se não há link quebrado. Todo push na `main` gera e publica o site pelo GitHub Actions, se não houver pendência que impeça.

Antes do primeiro merge, o dono do repositório precisa mudar **Settings > Pages > Source** para **GitHub Actions**. Se o merge vier antes, o GitHub publica a pasta do código e o site sai do ar.
