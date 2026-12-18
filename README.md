# portifolio

Página de links pessoal, no estilo "link na bio", com acesso ao WhatsApp e a uma página "Quem sou eu". É um site estático publicado no GitHub Pages.

## Tecnologias

### Base

| Tecnologia | Para quê |
|---|---|
| **Astro 7** | Gera o HTML estático, com zero JavaScript por padrão. A página carrega instantaneamente. |
| **TypeScript** | Tipagem nos componentes e nos dados dos links |
| **Node.js 22 LTS + pnpm** | Ambiente de desenvolvimento e gerenciador de pacotes. Só rodam na máquina local e no build, nunca no site publicado. |

### Design

| Tecnologia | Para quê |
|---|---|
| **Tailwind CSS v4** | Estilização rápida e consistente, sem arquivo de configuração |
| **Recursos de CSS moderno** | Cores em `oklch()`, dark mode automático, container queries e `:has()` |
| **View Transitions** (nativo do Astro) | Transição suave entre a página de links e a `/sobre` |
| **Lucide** + **Simple Icons** | Ícones gerais e o logo do WhatsApp |
| **Fontsource** (Inter ou Geist) | Fonte moderna auto-hospedada, sem depender do Google Fonts |
| **astro:assets** | Otimiza a foto automaticamente (WebP/AVIF, tamanho certo) |

### Qualidade

| Tecnologia | Para quê |
|---|---|
| **Biome** | Lint e formatação numa ferramenta só, bem mais rápido que ESLint + Prettier |
| **Lighthouse** | Medir performance, acessibilidade e SEO. A meta é 100 em tudo. |
| **Meta tags Open Graph** | Prévia bonita quando o link for compartilhado no WhatsApp e nas redes |

### Hospedagem e deploy

| Tecnologia | Para quê |
|---|---|
| **GitHub** | Repositório `portifolio`, que precisa ser público para o Pages gratuito |
| **GitHub Actions** | Faz o build e publica automaticamente a cada push na `main` |
| **GitHub Pages** | Serve o site em `seuusuario.github.io/portifolio` |

## Como rodar

Requer Node.js 22.12 ou mais novo e pnpm.

```bash
pnpm install     # instala as dependências
pnpm dev         # servidor local em http://localhost:4321/portifolio
pnpm build       # verifica os tipos e gera o site em dist/
pnpm preview     # serve o dist/ localmente
pnpm lint        # lint e formatação (Biome)
```

## Onde editar

| Arquivo | O que muda |
|---|---|
| `src/data/profile.ts` | Nome, bio, foto e número do WhatsApp |
| `src/data/links.ts` | Botões da página inicial |
| `src/pages/sobre.astro` | Texto da página "Quem sou eu" |
| `src/styles/global.css` | Cores e arredondamento (variáveis do tema) |

## Deploy

Cada push na `main` dispara o workflow `.github/workflows/deploy.yml`, que roda o lint, faz o build e publica no GitHub Pages. No repositório, em **Settings → Pages**, a origem precisa estar como **GitHub Actions**.
