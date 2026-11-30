# 🟢 Estilo Capturado: Minimal UI — Dashboard (`minimals.cc`)

| Propriedade | Valor |
| :--- | :--- |
| **Produto** | *Minimal — Client and Admin Dashboard* (template pago da [MUI Store](https://mui.com/store/previews/minimal-dashboard/)) |
| **Demo capturada** | [`https://minimals.cc/dashboard`](https://minimals.cc/dashboard) (login de demo pré-preenchido pelo próprio site) |
| **Versão** | `7.7.0` (lida de `localStorage["app-settings"].version`) |
| **Data da Captura** | `2026-11-30` |
| **Ferramentas** | [`tools/deep-capture`](../../tools/deep-capture/) (Playwright Chromium): `capture.mjs`, `summarize.mjs`, `dedupe-svg.mjs`, `build-css.mjs`. Dembrandt não usado (app atrás de login). |
| **Stack original** | React + Vite · MUI v7 com **CSS variables** (`cssVarPrefix: ''`, `colorSchemeSelector: data-color-scheme`) · Emotion · ApexCharts · Iconify (offline) · SimpleBar · FullCalendar · Sonner |
| **Estética** | *Clean Admin* — branco/cinza-azulado frio, um verde de marca (`#00A76F`), cards brancos com sombra difusa de 2 camadas e raio 16px, vidro (blur 20px) em popovers e drawers, tipografia Public Sans + Barlow nos títulos de destaque |
| **Tema** | Light por padrão + Dark completo (`data-color-scheme` no `<html>`, chave `theme-mode` no `localStorage`) |

---

## 🎨 Resumo Visual

### Tipografia
- **UI:** `Public Sans Variable` (100–900). **Display (h1–h3):** `Barlow` 700/800. Ambas SIL OFL, em [`source-assets/fonts/`](./source-assets/fonts/).
- Escala (`--font-*`): h1 `800 40→64px/1.25` · h2 `800 32→48px/1.33` · h3 `700 24→32px/1.5` · h4 `700 20→24px/1.5` · h5 `700 18→19px/1.5` · h6 `600 17→18px/1.56` · subtitle1 `600 16/24` · subtitle2 `600 14/22` · body1 `400 16/24` · body2 `400 14/22` · caption `400 12/18` · overline `700 12/18 uppercase` · button `700 14/24`.
- Fontes alternativas do painel de configurações: Inter, DM Sans, Nunito Sans.

### Paleta
| Papel | Light | Dark |
| :--- | :--- | :--- |
| Primária (default) | `#00A76F` (lighter `#C8FAD6` · light `#5BE49B` · dark `#007867` · darker `#004B50`) | igual |
| Secundária | `#8E33FF` | igual |
| Info / Success / Warning / Error | `#00B8D9` · `#22C55E` · `#FFAB00` · `#FF5630` | igual |
| Fundo default / paper / neutral | `#FFFFFF` · `#FFFFFF` · `#F4F6F8` | `#141A21` · `#1C252E` · `#28323D` |
| Texto primário / secundário / desabilitado | `#1C252E` · `#637381` · `#919EAB` | `#FFFFFF` · `#919EAB` · `#637381` |
| Divisor / hover / selecionado | `#919EAB` a 20% · 8% · 16% | igual |
| Cinzas | `50 #FCFDFD` `100 #F9FAFB` `200 #F4F6F8` `300 #DFE3E8` `400 #C4CDD5` `500 #919EAB` `600 #637381` `700 #454F5B` `800 #1C252E` `900 #141A21` | — |

**Presets de cor primária** (painel de configurações): default `#00A76F` · preset1 `#078DEE` · preset2 `#7635DC` · preset3 `#0C68E9` · preset4 `#FDA92D` · preset5 `#FF3030` (escalas completas em [`capture-output/TOKENS.md`](./capture-output/TOKENS.md)).

### Forma, elevação e layout
- `--spacing: 8px` · `--shape-borderRadius: 8px` (botões, inputs) · cards e dialogs `16px` · popovers `10px` · labels `6px`.
- Sombras customizadas `--customShadows-*`: `card` (2px + 12/24px), `dropdown`, `dialog`, `z1…z24` e sombras coloridas por cor (`primary`…`error`). Base cinza `#919EAB` no light e preta no dark.
- Layout: sidebar `300px` (mini `88px`, mobile `288px`) · header `72px` (mobile `64px`) com `backdrop-filter: blur(8px)` · conteúdo `max-width 1200px` com `40px` de padding lateral · item de nav `44px` (sub `36px`).

---

## 🔬 Efeitos e Padrões Encontrados

| Padrão | Resultado |
| :--- | :--- |
| `<canvas>` / WebGL | Só em bibliotecas (ApexCharts usa SVG; mapas MapLibre usam WebGL). Nenhum efeito próprio. |
| SVG animado | `minimal__border__animation__*` (borda com forma em movimento no card "Upgrade to Pro") |
| Vidro | Popovers, menus, autocomplete e drawers: `paper/90%` + 2 gradientes radiais SVG (ciano no canto superior direito, vermelho no inferior esquerdo, 10% de opacidade) + `blur(20px)` |
| Ícones da sidebar | SVG aplicado como `mask-image` com `background: currentColor` (herdam a cor do estado) |
| Keyframes | Só de bibliotecas (sonner, yarl, maplibre) + 2 do Emotion (spinner). Ver [`capture-output/keyframes.css`](./capture-output/keyframes.css). |
| Transições | Padrão MUI `cubic-bezier(0.4, 0, 0.2, 1)`: 150ms (hover), 250ms (botões), 300ms (sombras/collapse) |

---

## 📦 O que foi capturado

| Item | Quantidade | Onde |
| :--- | :--- | :--- |
| Telas do menu (todas, incluindo detalhe/criação) | **70 rotas × light/dark** + 67 páginas inteiras | [`capture-output/screenshots/SCREENS.md`](./capture-output/screenshots/SCREENS.md) |
| Variantes de configuração | 18 (6 presets de cor, contraste, nav apparent/horizontal/mini, layout largo, Inter, RTL, drawers) | [`capture-output/variants/`](./capture-output/variants/) |
| **Chat — captura dedicada** | **19 vistas × light/dark** (estados, hover, busca, grupo, nova conversa, tablet, mobile, 1920px) | [`capture-output/chat/screenshots/SCREENS.md`](./capture-output/chat/screenshots/SCREENS.md) |
| Variáveis CSS | 361 por tema + 45 de layout/navegação resolvidas | [`capture-output/TOKENS.md`](./capture-output/TOKENS.md) |
| Componentes (estilos computados + regras de estado) | 90+ seletores | [`capture-output/COMPONENTS.md`](./capture-output/COMPONENTS.md) |
| Elementos do chat (balões, contatos, header, composer…) | 27 elementos medidos em cada estado | [`capture-output/chat/PICKS.md`](./capture-output/chat/PICKS.md) |
| Fontes | 6 `.woff2` | [`source-assets/fonts/`](./source-assets/fonts/) |
| Ícones | 221 nomes Iconify + SVGs únicos por coleção | [`capture-output/ASSETS.md`](./capture-output/ASSETS.md) |
| Vetores | 70 gráficos SVG (ApexCharts), 28 ilustrações, 315 arquivos `.svg` (sidebar, vazios, arquivos, bandeiras) | [`source-assets/svg/`](./source-assets/svg/) |

---

## ⚖️ Licenças dos assets

O Minimal é um **template pago**. Este repositório é público, então:

| Grupo | Licença | Versionado? |
| :--- | :--- | :--- |
| Tokens, medidas, specs, receitas CSS, screenshots de referência | Fatos de design / referência | ✅ |
| Fontes Public Sans, Barlow | SIL OFL 1.1 | ✅ |
| Ícones Iconify: Solar (CC BY 4.0), Eva (MIT), Mingcute (Apache 2.0), Carbon (Apache 2.0), Google Material `ic` (Apache 2.0) | Open source | ✅ |
| Bandeiras `country-flag-icons` | MIT | ✅ |
| Gráficos SVG (renderização do ApexCharts com dados de demo) | Saída de biblioteca MIT | ✅ |
| Ilustrações, logo, ícones `custom`/`inline`/`socials`/`payments`, arquivos do CDN do Minimal (`svg/files/pub-*`) | **Proprietário (template pago)** | ❌ — só local, via [`.gitignore`](./.gitignore) |
| Bundles JS/CSS originais | Proprietário | ❌ — não baixados (nomes de ícones lidos só em memória) |

Para usar num produto: tokens + receitas + nomes de ícones Iconify + as suas próprias ilustrações. Para o código-fonte oficial do tema, a [versão gratuita](https://github.com/minimal-ui-kit/minimal.free) (MIT) tem a mesma estrutura de `theme/` (com paleta azul e DM Sans).

---

## 📁 Índice
- [`GUIA-REPRODUCAO-DESIGN.md`](./GUIA-REPRODUCAO-DESIGN.md) — como aplicar, componentes, app shell e **anatomia do chat**
- [`portable-kit/minimals-complete.css`](./portable-kit/minimals-complete.css) — fontes + tokens light/dark + receitas (`.mnl-*`)
- [`portable-kit/examples/chat.html`](./portable-kit/examples/chat.html) — chat completo feito só com o kit ([preview light](./previews/kit-chat-light.png) · [dark](./previews/kit-chat-dark.png))
- [`capture.config.json`](./capture.config.json) e [`capture.chat.config.json`](./capture.chat.config.json) — para refazer ou atualizar a captura
