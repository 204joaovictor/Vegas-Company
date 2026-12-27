# Site da Vegas Company

Requer Node 22 ou mais novo.

```bash
npm install
npm run dev              # desenvolvimento
npm run build            # verifica tipos e gera dist/
npm run preview          # serve dist/ em http://localhost:4321
npm test                 # Playwright e axe, em computador e celular
npm run test:lighthouse  # com o preview rodando
```

Para rever a abertura: `http://localhost:4321/?abertura`.

Textos e contatos ficam em `src/data/site.ts`; imagens, em `src/data/imagens.ts`.
Mais detalhes em `../docs/arquitetura.md`.

**Antes de publicar:** veja as pendências de validação em `../docs/relatorio-de-testes.md`.
