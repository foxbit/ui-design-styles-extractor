# 📘 Guia de Reprodução — Minimal UI Dashboard (`minimals.cc`)

Como aplicar o visual do Minimal (light + dark) em qualquer app — CSS puro, Tailwind ou MUI — com foco especial na **tela de chat**.

Fontes de verdade, em ordem: [`capture-output/TOKENS.md`](./capture-output/TOKENS.md) (valores) → [`capture-output/COMPONENTS.md`](./capture-output/COMPONENTS.md) e [`capture-output/chat/PICKS.md`](./capture-output/chat/PICKS.md) (medidas e regras de estado) → telas em [`SCREENS.md`](./capture-output/screenshots/SCREENS.md) e [`chat/SCREENS.md`](./capture-output/chat/screenshots/SCREENS.md).

---

## 1. Princípios do estilo

1. **Neutros frios e um só verde.** Tudo é cinza-azulado (`#919EAB` é a base de bordas, hovers e sombras); o verde `#00A76F` marca o item ativo, CTAs e o balão enviado.
2. **Botão principal é escuro, não verde.** O CTA padrão (`Add user`, `Upgrade`) é *contained inherit*: `#1C252E` no light e `#FFFFFF` no dark. O verde aparece em ações de destaque.
3. **Cards sem borda.** Superfícies usam `--customShadows-card` (contorno de 2px + difusão 12/24px) e raio 16px.
4. **Estados por transparência.** Hover = cinza 500 a 8%, selecionado = 16%, foco = 24%, divisor = 20%. Status em *labels soft* (cor a 16% + texto na variação dark/light).
5. **Vidro em camadas flutuantes.** Popovers, menus e drawers: papel a 90% + `blur(20px)` + dois brilhos radiais (ciano e vermelho).
6. **Tipografia de produto.** Public Sans em toda a UI, 600 para títulos de card e nomes, 700 para botões e labels; Barlow só em números/títulos grandes (h1–h3).

---

## 2. Instalação rápida (CSS puro / qualquer framework)

1. Copie [`source-assets/fonts/`](./source-assets/fonts/) (OFL) e [`portable-kit/`](./portable-kit/) para o projeto.
2. Importe **`portable-kit/minimals-complete.css`** (= `minimals-tokens.css` + `minimals-recipes.css`). Ajuste o caminho das fontes no `@font-face` se mover os arquivos.
3. Tema: `<html data-color-scheme="light|dark">`. Defina-o **no `<head>` antes do CSS**, para não piscar nem disparar transições na carga.
4. Ícones: `@iconify/react` (ou `iconify-icon`) com os nomes de [`capture-output/icon-names.json`](./capture-output/icon-names.json). Coleções principais: `solar:*-bold-duotone` (navegação, ações), `eva:*` (setas, mais), `mingcute:*`.
5. Exemplo completo: [`portable-kit/examples/chat.html`](./portable-kit/examples/chat.html) ([light](./previews/kit-chat-light.png) · [dark](./previews/kit-chat-dark.png)).

### 2.1 Com MUI (React)
O Minimal é MUI v7 com CSS variables. Para reproduzir 1:1, use a estrutura de tema da versão gratuita oficial ([minimal.free](https://github.com/minimal-ui-kit/minimal.free), MIT → `src/theme/`) e troque os valores pelos capturados:
- `theme-config.ts`: `fontFamily.primary = 'Public Sans Variable'`, `secondary = 'Barlow'`; `palette.primary` = escala verde (seção 3.1); `cssVariables: { cssVarPrefix: '', colorSchemeSelector: 'data-color-scheme' }`.
- Adicione o esquema `dark` com os valores da coluna dark (fundo `#141A21/#1C252E/#28323D`, texto `#FFF/#919EAB/#637381`, sombras sobre `#000`).
- `custom-shadows.ts` e `shadows.ts` da versão gratuita já batem com os valores capturados.

### 2.2 Com Tailwind v4
```css
@import './minimals-tokens.css';
@theme inline {
  --color-primary: var(--palette-primary-main);
  --color-primary-light: var(--palette-primary-light);
  --color-primary-lighter: var(--palette-primary-lighter);
  --color-primary-dark: var(--palette-primary-dark);
  --color-paper: var(--palette-background-paper);
  --color-canvas: var(--palette-background-default);
  --color-neutral: var(--palette-background-neutral);
  --color-fg: var(--palette-text-primary);
  --color-fg-muted: var(--palette-text-secondary);
  --color-fg-disabled: var(--palette-text-disabled);
  --color-divider: var(--palette-divider);
  --color-success: var(--palette-success-main);
  --color-warning: var(--palette-warning-main);
  --color-error: var(--palette-error-main);
  --color-info: var(--palette-info-main);
  --radius-md: 8px; --radius-card: 16px; --radius-pop: 10px; --radius-label: 6px;
  --shadow-card: var(--customShadows-card);
  --shadow-dropdown: var(--customShadows-dropdown);
  --shadow-dialog: var(--customShadows-dialog);
  --font-sans: 'Public Sans Variable', system-ui, sans-serif;
  --font-display: 'Barlow', sans-serif;
}
@custom-variant dark (&:where([data-color-scheme=dark], [data-color-scheme=dark] *));
```

---

## 3. Tokens

### 3.1 Cores
| Papel | Light | Dark | Variável |
| :--- | :--- | :--- | :--- |
| Canvas | `#FFFFFF` | `#141A21` | `--palette-background-default` |
| Card / paper | `#FFFFFF` | `#1C252E` | `--palette-background-paper` |
| Neutro (cabeçalho de tabela, balão recebido, seções) | `#F4F6F8` | `#28323D` | `--palette-background-neutral` |
| Texto | `#1C252E` | `#FFFFFF` | `--palette-text-primary` |
| Texto secundário | `#637381` | `#919EAB` | `--palette-text-secondary` |
| Texto desabilitado / timestamps | `#919EAB` | `#637381` | `--palette-text-disabled` |
| Ícones (ação) | `#637381` | `#919EAB` | `--palette-action-active` |
| Divisor | `#919EAB` 20% | idem | `--palette-divider` |
| Hover / selecionado / foco | `#919EAB` 8% / 16% / 24% | idem | `--palette-action-hover/selected/focus` |
| Primária | `#00A76F` (`#C8FAD6` `#5BE49B` `#007867` `#004B50`) | idem | `--palette-primary-*` |
| Semânticas | info `#00B8D9` · success `#22C55E` · warning `#FFAB00` · error `#FF5630` | idem | `--palette-<cor>-main` (+ lighter/light/dark/darker) |

Contraste alto (`contrast: high`): o canvas vira `#F4F6F8` e os cards ficam brancos sobre ele (ver [`variants/contrast-high.jpg`](./capture-output/variants/contrast-high.jpg)).

### 3.2 Tipografia
Use as variáveis prontas `--font-h1` … `--font-button` (shorthand `font:`). Títulos de página: h4 (`20px` → `24px` em ≥900px). Título de card: `600 18px/28px`. Subheader de card: body2 secundário.

### 3.3 Espaço, raio, sombra
- Base `8px`. Gutters de card `24px`; grid `24px` (`--Grid-*Spacing: 3`).
- Raios: botões/inputs/itens `8px` · cards/dialogs `16px` · popovers `10px` · menu items `6px` · labels `6px` · imagens do chat `12px` · avatares/icon buttons `50%`.
- Sombras: cards `--customShadows-card`; popovers e drawers `--customShadows-dropdown`; dialogs `--customShadows-dialog`; botão primário em hover `--customShadows-primary`.

---

## 4. Componentes (classes do kit)

| Componente | Spec capturada | Classe |
| :--- | :--- | :--- |
| Botão | `h 36` · `pad 6/12` · raio 8 · `700 14/24` · transições 250ms. sm `h 30`, lg `h 48` | `.mnl-btn` + `--contained` (escuro), `--primary`, `--outlined`, `--soft`, `--text` |
| Icon button | `36×36` (sm `30`) · raio 50% · cor `--palette-action-active` · hover 8% | `.mnl-icon-btn` |
| Card | raio 16 · `--customShadows-card` · header `24px 24px 0` | `.mnl-card`, `__header`, `__title`, `__subheader` |
| Label (status) | `h 24` · `pad 0 6` · raio 6 · `700 12/18` · fundo cor/16% · texto dark (light) / light (dark) | `.mnl-label--success` etc. |
| Chip | soft cinza 16% · `h 32` raio 10 (sm `h 24` raio 8) · `400 13px` | `.mnl-chip` |
| Input outlined | `h 56` · raio 8 · borda cinza 20% → hover cor do texto → foco **2px cor do texto** · label `600 12px` secundário | `.mnl-field` |
| Tabela | head `h 56` · `600 14px` secundário sobre neutro; células `pad 16` com borda inferior **tracejada** 20% | `.mnl-table` |
| Tabs | sem fundo · `gap 40px` · ativo `600` texto primário + indicador 2px na cor do texto | `.mnl-tabs`, `.mnl-tab` |
| Popover/menu | vidro · raio 10 · `pad 4` · itens `h 44` raio 6 `pad 6/8` | `.mnl-glass.mnl-popover`, `.mnl-menu-item` |
| Dialog | paper · raio 16 · `--customShadows-dialog` | `.mnl-dialog` |
| Badge de status | ponto `10px` (online `#22C55E`, away `#FFAB00`, busy `#FF5630`, offline cinza) + contador `20px` vermelho | `.mnl-badge-dot--*`, `.mnl-badge-count` |
| Paginação | itens `32px` raio 16 · ativo fundo `#1C252E` texto branco | — |
| Switch | trilho `20px` raio 10 · off cinza 48% · on primária | — |

Regras de estado completas (hover, selecionado, foco, disabled e overrides do dark) estão nos blocos *regras de estado* de [`COMPONENTS.md`](./capture-output/COMPONENTS.md).

---

## 5. App shell

```
┌ sidebar 300px (fundo = canvas, borda direita cinza 12%) ┬ header 72px sticky (canvas 80% + blur 8px) ───────────┐
│ logo (pad 24/0/8/40)                                     │ [≡] Team 1 [Free] ⇅            🔍⌘K  🇬🇧  🔔4  👥  ⚙  (avatar)│
│ OVERVIEW  ← subheader 700 11px uppercase, pad 16/8/8/12  ├──────────────────────────────────────────────────────────┤
│ ▣ App     ← item 44px, raio 8, pad 4/8/4/12, ícone 24     │  container max 1200px, pad 8 / 40 / 64                   │
│   ativo: verde #00A76F sobre verde 8%                    │  Título h4 (24px) + breadcrumbs (body2 secundário, “•”)  │
│ ▣ User  ›  → sub-itens 36px com linha-guia à esquerda    │  cards 16px em grid de 24px                              │
└──────────────────────────────────────────────────────────┴──────────────────────────────────────────────────────────┘
```
- Ícones da sidebar são SVG aplicados como máscara (`.mnl-nav-icon` com `--icon: url(...)`), então herdam a cor do estado.
- Abaixo de 1200px a sidebar some e o header vira 64px com botão de menu (drawer de 288px).
- Variantes: *mini* (88px, só ícones), *horizontal* (barra de 64px sob o header), *apparent* (sidebar escura sólida). Telas em [`variants/`](./capture-output/variants/).

---

## 6. 💬 Chat — anatomia completa

Telas de referência: [`chat/screenshots/SCREENS.md`](./capture-output/chat/screenshots/SCREENS.md) (19 vistas × light/dark). Medidas: [`chat/PICKS.md`](./capture-output/chat/PICKS.md).

```
Página: título h4 "Chat" (24px, mb 40px) → card do chat (raio 16, sombra card, altura 680px num viewport de 900px)
┌ CONTATOS 320px ───────────┬ SALA (flex 1) ──────────────────────────────────────┬ DETALHES 280px ─────────┐
│ avatar 48 ●   [‹] [+👤]   │ HEADER 72px · pad 8/8/8/20 · borda inferior 20%     │ avatar 96 · nome (sub1)  │
│ ┌ Search contacts… ─────┐ │ avatar 40● Nome (sub2) / online (body2 sec)  📞 🎥 ▥ ⋮│ cargo (body2 sec)        │
│ └ input 56px, raio 8 ───┘ │─────────────────────────────────────────────────────│ ▸ INFORMATION  (40px,    │
│ ▌avatar 48● Nome     2 min│ MENSAGENS (scroll, pad 0 20 40)                     │   overline sobre neutro) │
│ ▌prévia body2 sec        ●│  recebida: avatar 32 + “Lucian, 5 hours” (caption)  │   📍 endereço · 📞 · ✉   │
│  item 72px · pad 12/20    │  ┌ balão neutro, max 320, pad 12, raio 8, body2 ┐   │ ▸ ATTACHMENTS (10)       │
│  gap 16 · selecionado 16% │  └──────────────────────────────────────────────┘   │   miniatura 40px raio 10 │
│  hover 8%                 │                      enviada: “4 minutes” →  ┌ verde ┐│   nome body2 · data cap. │
│  não lido: prévia 600 +   │                                              │#C8FAD6││                          │
│  ponto ciano 8px          │   ações no hover (↩ ☺ 🗑, 26px, fade .2s)    └───────┘│                          │
│                           │ COMPOSER 56px · borda superior 20% · pad 0 8        │                          │
│                           │ ☺  Type a message…                        🖼 📎 🎤 │                          │
└───────────────────────────┴─────────────────────────────────────────────────────┴──────────────────────────┘
```

| Elemento | Light | Dark | Medidas |
| :--- | :--- | :--- | :--- |
| Card do chat | paper `#FFFFFF` | `#1C252E` | raio 16 · sombra card · `display:flex` |
| Coluna de contatos | — | — | `320px`, borda direita divisor; recolhida = `96px` (só avatares, transição `width .2s`) |
| Item de contato | texto `#1C252E` | `#FFFFFF` | `72px` · pad `12/20` · gap 16 · hover 8% · selecionado 16% |
| Nome / prévia / hora | `600 14/22` · `400 14/22 #637381` · `12px #919EAB` | `#FFF` · `#919EAB` · `#637381` | prévia com reticências; não lido = prévia `600` + ponto `8px #00B8D9` |
| Status no avatar | online `#22C55E` · away `#FFAB00` · busy `#FF5630` · offline `#919EAB` | offline `#637381` | ponto `10px` no canto inferior direito; contador vermelho `20px` quando recolhido |
| Avatar de grupo | — | — | 2 avatares `32px` sobrepostos (canto sup. dir. e inf. esq.) com anel 2px da cor do paper |
| Header da sala | borda inferior 20% | idem | `72px` · pad `8/8/8/20` · nome `600 14` · status `400 14` secundário · 4 icon buttons `36px` |
| Balão recebido | `#F4F6F8` + texto `#1C252E` | `#28323D` + `#FFFFFF` | `max-width 320` · pad 12 · raio 8 · body2 |
| Balão enviado | `#C8FAD6` (primary-lighter) + `#1C252E` | **igual** ao light | idem, alinhado à direita |
| Meta da mensagem | `12px #919EAB` | `#637381` | acima do balão; recebida inclui o nome (“Lucian, 5 hours”) |
| Imagem na mensagem | — | — | `320×220` raio 12, hover opacidade .9 |
| Ações da mensagem | ícones `#637381` | `#919EAB` | abaixo do balão, `26px`, `opacity 0 → 1` em `.2s` no hover |
| Composer | borda superior 20% | idem | `56px` · pad `0 8` · placeholder `#919EAB` · ícones emoji/imagem/anexo/mic |
| Painel de detalhes | — | — | `280px` · borda esquerda · avatar 96 · seções com toggle `40px` (overline `700 12px` sobre neutro), collapse `height .3s` |
| Miniatura de arquivo | `#F4F6F8` | `#28323D` | `40px` raio 10 |
| Busca de contatos / destinatários | popover de vidro | idem | itens `44px` raio 6 `pad 6/8` · nova conversa usa *autocomplete* com chips |

### Comportamento responsivo (capturado)
| Largura | Contatos | Detalhes | Tela |
| :--- | :--- | :--- | :--- |
| ≥ 1200px | coluna 320px (recolhível para 96px) | aberto por padrão (botão ▥ fecha) | `chat.jpg`, `chat--details-closed.jpg`, `chat--contacts-collapsed.jpg`, `chat--wide-1920.jpg` |
| 900–1199px | coluna 320px (regra CSS `display:flex` a partir de 900px) | *não capturado nesta faixa* — o kit sobrepõe o painel à direita | — |
| < 900px | **some**; abre num drawer de vidro de 320px pela **aba verde** fixa na borda esquerda | sobreposto | `chat--tablet*.jpg`, `chat--mobile*.jpg` |

A implementação de referência com tudo acima está em [`portable-kit/examples/chat.html`](./portable-kit/examples/chat.html) e nas classes `.mnl-chat*`, `.mnl-msg*` de [`minimals-recipes.css`](./portable-kit/minimals-recipes.css).

---

## 7. Checklist de aplicação
- [ ] `data-color-scheme` definido no `<head>` (sem flash; MUI usa `InitColorSchemeScript`)
- [ ] `box-sizing: border-box` global (o kit já inclui) — sem ele header e itens ficam mais altos
- [ ] Public Sans carregando (`document.fonts.check('14px "Public Sans Variable"')`)
- [ ] Nenhuma cor fixa: tudo via `--palette-*` (garante o dark)
- [ ] Cards sem borda, só `--customShadows-card`
- [ ] CTA principal *contained inherit* (escuro/branco); verde só para destaque e item ativo
- [ ] Status sempre em *label soft*; bordas de tabela tracejadas
- [ ] Popovers e drawers com a receita de vidro
- [ ] Ícones pelos nomes Iconify; ilustrações próprias (as do Minimal são proprietárias)
