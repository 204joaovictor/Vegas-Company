# Vegas Company

Site institucional da Vegas Company, desenvolvido com Astro e TypeScript. O site é pré-renderizado como arquivos estáticos em `dist/`.

## Desenvolvimento local

Requer Node.js 22 ou mais novo.

```bash
npm ci
npm run dev
npm run build
npm run preview
```

## Estrutura

- `src/pages/`: páginas do site.
- `src/components/`: componentes Astro reutilizados.
- `src/data/`: textos, contatos, métricas e referências de imagens.
- `src/assets/`: imagens e fontes processadas pelo Astro.
- `public/`: arquivos servidos sem transformação.

## Publicação

O projeto será conectado ao Cloudflare Workers Builds pelo diretório raiz deste repositório. O build usa `npm run build` e gera `dist/`.

