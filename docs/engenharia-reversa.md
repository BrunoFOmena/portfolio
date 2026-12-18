# Engenharia reversa: página de perfil do Linktree

Análise feita em 18/12/2026 a partir de um perfil público (`linktr.ee/linktree`): HTML, dados embutidos (`__NEXT_DATA__`) e folhas de estilo. O objetivo é entender **o formato** da página para construir a nossa com design próprio. Nada da marca, logo, fonte ou imagens deles será usado.

## 1. Como a página é feita

| Aspecto | Como o Linktree faz | Como nós vamos fazer |
|---|---|---|
| Framework | Next.js (React) | Astro |
| Renderização | O `<body>` chega quase vazio; todo o conteúdo é montado por JavaScript no navegador | HTML pronto no build, zero JS |
| Dados | Um JSON grande (`__NEXT_DATA__`, cerca de 70 KB) com perfil, links e tema | Um arquivo `src/data/links.ts` |
| CSS | Tailwind + CSS próprio, cerca de 300 KB | Tailwind v4, só o que for usado |
| Fonte | Fonte proprietária em `.woff2` com `font-display: swap` | Inter ou Geist via Fontsource, também com `swap` |
| Peso total | Alto (React, analytics, consentimento de cookies, pixels) | Poucos KB |

A nossa versão pode ser mais rápida que o original justamente por não precisar de JavaScript.

## 2. Estrutura visual (de cima para baixo)

```
┌──────────────────────────────┐
│                        [⋯]   │  ← botão "compartilhar" no canto
│           ( foto )           │  ← avatar redondo, ~96px
│         Nome / título        │  ← nome em destaque
│        bio curta (1-2 l.)    │  ← texto menor, cor suave
│      [ícones sociais]        │  ← opcional (topo ou rodapé)
│                              │
│  ┌────────────────────────┐  │
│  │ [ic]   Link 1          │  │  ← botões empilhados,
│  └────────────────────────┘  │    largura total da coluna
│  ┌────────────────────────┐  │
│  │ [ic]   Link 2          │  │
│  └────────────────────────┘  │
│                              │
│      [ícones sociais]        │  ← posição padrão: rodapé
│          rodapé              │
└──────────────────────────────┘
```

- **Uma coluna central** com largura máxima de cerca de 580 a 680px. No celular ocupa a tela toda, com margem lateral de ~16px.
- **Fundo** da página inteira: cor sólida, gradiente, imagem ou vídeo.

## 3. Componentes

### Cabeçalho (perfil)
- Avatar: círculo, tamanho pequeno (`avatarMode: CIRCLE_SMALL`), ~96px. Também existe um modo com banner no topo.
- Título: o nome da pessoa.
- Descrição: bio curta, centralizada.

### Botão de link (componente principal)
Dados de cada link no JSON: `title`, `url`, `thumbnail`, `type`, `position`.

| Propriedade | Valor observado |
|---|---|
| Altura mínima | 3.5rem a 4rem (56 a 64px), boa área de toque no celular |
| Largura | 100% da coluna |
| Texto | Centralizado, uma linha, peso médio |
| Miniatura | Opcional, à esquerda (~40 a 48px); o texto continua centralizado |
| Cantos | Configurável: reto, levemente arredondado (`ROUNDED_SM`), bem arredondado ou pílula (`9999px`) |
| Estilo | Configurável: preenchido (`FILL`), contorno, com sombra |
| Hover | Leve aumento de escala (~1.02) com transição suave |
| Espaçamento entre botões | ~12 a 16px |
| Menu | Ícone `⋯` à direita para compartilhar o link |

### Ícones sociais
- Linha de ícones monocromáticos.
- Posição configurável: topo ou rodapé (`socialLinksPosition: BOTTOM` é o padrão).

### Rodapé
- Logo da plataforma e chamada para criar conta. **Não teremos isso.** No nosso lugar entra só um crédito discreto, se você quiser.

## 4. Sistema de temas

Cada perfil tem um objeto `theme` com poucas variáveis, e todo o visual sai delas:

```json
{
  "luminance": "LIGHT",
  "background": { "type": "COLOR", "color": "#ffffff" },
  "buttonStyle": {
    "type": "FILL",
    "backgroundStyle": { "color": "#43E660" },
    "cornerStyle": { "type": "ROUNDED_SM" },
    "shadowStyle": { "type": "SHADOW_NONE" },
    "textStyle": { "color": "#1E2330" }
  },
  "typeface": { "family": "...", "color": "#0A0B0D" }
}
```

**O que vamos aproveitar:** a mesma ideia, mas com variáveis CSS (`--bg`, `--btn-bg`, `--btn-text`, `--radius`, `--text`), assim mudar o visual inteiro é trocar 5 ou 6 valores. O dark mode vem de graça com `light-dark()`.

## 5. SEO e compartilhamento

Meta tags encontradas na página:

| Tag | Uso |
|---|---|
| `description` | Bio do perfil |
| `og:title`, `og:description`, `og:image` (600x600), `og:type=profile` | Prévia ao compartilhar no WhatsApp e nas redes |
| `twitter:card=summary_large_image` | Prévia no X |
| `canonical` | URL oficial da página |
| `viewport` com `viewport-fit=cover` | Ocupa a tela toda em celulares com notch |
| Favicons em vários tamanhos + `site.webmanifest` | Ícone na aba e ao salvar na tela inicial |
| Dados estruturados (schema.org `Person` ou `Organization`) | Ajudam o Google a entender o perfil |

Vamos replicar todas, com os nossos dados.

## 6. O que fica de fora

Recursos do Linktree que não fazem sentido para dois links fixos:

- Analytics e pixels (Google, Facebook, TikTok)
- Banner de consentimento de cookies (sem rastreamento, não precisa)
- Links agendados, protegidos por senha ou com restrição de idade
- Loja, pagamentos e monetização
- Abas e múltiplas páginas
- Botão de compartilhar em cada link (podemos ter um só, no topo, usando a Web Share API)

## 7. Resumo para a nossa página

1. **Coluna central** de ~600px, fundo com gradiente suave.
2. **Cabeçalho**: foto redonda de 96px, nome, bio de uma linha.
3. **Dois botões** com 56px de altura, ícone à esquerda e texto centralizado:
   - WhatsApp, abrindo `https://wa.me/55DDDNUMERO?text=...`
   - Quem sou eu, levando para `/sobre`
4. **Hover** com escala 1.02 e transição; foco visível para teclado.
5. **Tema** em variáveis CSS, com dark mode automático.
6. **Meta tags** Open Graph completas para a prévia no WhatsApp.
7. **Zero JavaScript**, exceto o botão opcional de compartilhar.
