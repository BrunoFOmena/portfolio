# portfolio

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
| **Fontsource** (Onest + JetBrains Mono) | Fontes auto-hospedadas, sem depender do Google Fonts |
| **astro:assets** | Otimiza as fotos automaticamente (WebP, vários tamanhos) |
| **sharp** | Trata as fotos originais: corrige a rotação, remove metadados e gera avatar e prévia |

### Qualidade

| Tecnologia | Para quê |
|---|---|
| **Biome** | Lint e formatação numa ferramenta só, bem mais rápido que ESLint + Prettier |
| **Lighthouse** | Medir performance, acessibilidade e SEO. A meta é 100 em tudo. |
| **Meta tags Open Graph** | Prévia bonita quando o link for compartilhado no WhatsApp e nas redes |

### Hospedagem e deploy

| Tecnologia | Para quê |
|---|---|
| **GitHub** | Repositório `portfolio`, que precisa ser público para o Pages gratuito |
| **GitHub Actions** | Faz o build e publica automaticamente a cada push na `main` |
| **GitHub Pages** | Serve o site em `seuusuario.github.io/portfolio` |

## Como rodar

Requer Node.js 22.12 ou mais novo e pnpm.

```bash
pnpm install     # instala as dependências
pnpm dev         # servidor local em http://localhost:4321/portfolio
pnpm build       # verifica os tipos e gera o site em dist/
pnpm preview     # serve o dist/ localmente
pnpm lint        # lint e formatação (Biome)
```

## Onde editar

| Arquivo | O que muda |
|---|---|
| `src/data/profile.ts` | Nome, bio, GitHub e número do WhatsApp |
| `src/data/links.ts` | Botões da página inicial |
| `src/data/projetos.ts` | Projetos da página "Projetos" (textos e telas) |
| `src/data/sobre.ts` | Serviços, setores, diferenciais e etapas da página "Quem sou eu" |
| `src/pages/sobre.astro` | Textos e layout da página "Quem sou eu" |
| `src/styles/global.css` | Cores e fontes (variáveis do tema) |

## Fotos

As fotos originais ficam na raiz do projeto e fora do git:

| Original | Uso |
|---|---|
| `IMG_1455.jpg` (convertida do HEIC) | Avatar e imagem de prévia no WhatsApp |
| `IMG_1457.HEIC` | Foto da abertura da página "Quem sou eu" |
| `IMG_1456.JPG.jpeg` | Foto da seção "Prazer, Bruno" |

Para trocar uma foto, substitua o original e rode `node scripts/prepare-images.mjs`. O script corrige a rotação, remove os metadados (como a localização) e gera `src/assets/foto-hero.jpg`, `src/assets/foto-sobre.jpg`, `src/assets/avatar.jpg` e `public/og.jpg`. Fotos em HEIC de verdade precisam ser convertidas para JPG antes.

## Projetos

Os originais (vídeo e prints) ficam em `PORTFOLIO/`, fora do git. Para adicionar um projeto:

1. Inclua o projeto em `scripts/prepare-project.mjs` e rode `node scripts/prepare-project.mjs nome-do-projeto` (precisa do ffmpeg)
2. Inclua os textos e as telas em `src/data/projetos.ts`

O script gera `public/projetos/<nome>/` (vídeo e capa) e `src/assets/projetos/<nome>/` (telas).

## Deploy

Cada push na `main` dispara o workflow `.github/workflows/deploy.yml`, que roda o lint, faz o build e publica no GitHub Pages. No repositório, em **Settings → Pages**, a origem precisa estar como **GitHub Actions**.
