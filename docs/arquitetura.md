# Arquitetura

Site estático em Astro 7 com TypeScript e CSS próprio. O resultado do build é HTML, CSS, imagens e poucos scripts pequenos: não há servidor, banco de dados, cookies nem ferramenta de análise.

## Pastas do projeto
| Pasta | Conteúdo |
|---|---|
| `site/` | Código do site |
| `docs/` | Documentação |
| `entregas/` | Vídeos da abertura |
| `pesquisa/original/` | Cópia do site atual, fonte de todos os textos |
| `pesquisa/capturas/` | Telas do original e do novo em 4 larguras |
| `pesquisa/ferramentas/` | Script que tira as capturas |

## Dentro de `site/`
| Caminho | Papel |
|---|---|
| `src/data/site.ts` | Todos os textos, contatos, serviços, números e perguntas |
| `src/data/imagens.ts` | Vídeos, fotos, equipe e logos de clientes |
| `src/data/logo.ts` | Logo em vetor, redesenhado a partir da imagem do site |
| `src/layouts/Base.astro` | Estrutura comum, SEO, dados estruturados |
| `src/components/` | Partes reutilizáveis |
| `src/pages/` | Uma página por arquivo |
| `src/styles/global.css` | Cores, tamanhos e regras gerais |
| `public/abertura.js` | Decide, antes do primeiro desenho da tela, se a abertura toca, e cuida de encerrá-la |
| `public/.htaccess` | Cabeçalhos de segurança e página 404 na hospedagem atual |

## Componentes com comportamento
| Componente | O que faz |
|---|---|
| `Abertura` | Animação de entrada, com a biblioteca Motion |
| `Trilho` | Rolagem lateral; usado por `Reels`, `Equipe` e `Galeria` |
| `Marcas` | Esteira de logos |
| `Numeros` | Contagem de 0 ao valor |
| `Galeria` | Fotos em trilho e visor ampliado em `dialog` |
| `Cabecalho` | Menu do celular em `dialog` modal |

## Como mudar
- **Texto, telefone ou número:** `src/data/site.ts`.
- **Cliente, vídeo ou pessoa da equipe:** coloque a imagem em `src/assets/` e acrescente uma linha em `src/data/imagens.ts`.
- **Cor ou espaçamento:** início de `src/styles/global.css`.

## Segurança
- Política de conteúdo (CSP) com hash de cada script. Ela só vale no site construído, não em `npm run dev`; teste com `npm run build` e `npm run preview`.
- Evite `style=""` direto no HTML: a CSP bloqueia.
- O formulário de contato não envia nada a servidor; apenas monta o endereço do WhatsApp.
