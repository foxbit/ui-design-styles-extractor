# 🎨 UI Design Styles Extractor — Biblioteca & Protocolo de Captura de Design Systems para LLMs

Este repositório armazena **Design Systems completos, tokens, fontes variáveis, componentes interativos e motores de animação** extraídos de sites de referência com nível de fidelidade de engenharia reversa (*Deep Extraction*).

O objetivo deste repositório é permitir que **qualquer LLM ou Agente de Código** (Antigravity, Claude Code, Cursor, Windsurf, ChatGPT, etc.):
1. **Capture novos sites e apps (inclusive dashboards atrás de login)** seguindo a metodologia de 6 fases documentada abaixo — tokens por tema, todos os componentes e seus estados, todas as telas e estados interativos, fontes, ícones e vetores, indo além do CSS estático (`<canvas>`, SVG SMIL, `@property` Houdini, micro-interações `onPointerMove`).
2. **Aplique qualquer estilo armazenado aqui** em outro site ou aplicação existente com fidelidade visual e interativa de 100%.

---

## 🗂️ Catálogo de Estilos Capturados (`styles/`)

| Estilo / Pasta | Site de Origem | Data da Captura | Estética & Características | Fontes Principais | Efeitos Especiais Extraídos | Documentação & Kit |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **[`voicestudio.sh`](./styles/voicestudio.sh/)** | [`https://voicestudio.sh/`](https://voicestudio.sh/) | `2026-10-20` | **Dark Editorial & Technical Audio Luxury** (`#0b0b0b` + *Warm Bone* `#f4ede0` + acentos Peach/Rose/Mint `#f7ae73`, `#f47fa3`, `#a9c8a0`) | `Bricolage Grotesque`, `Fraunces`, `Geist`, `Geist Mono` (`.woff2` inclusas) | Motor `<canvas>` ASCII interativo (`30fps`), Logo SVG Morphing (SMIL), `.sh`/`.hub` Spring Pop, Spotlight Radial + Tilt 3D (`--mx`/`--my`/`--rx`/`--ry`), Borda `Conic Sweep` com aura `blur(16px)`, 6 Cenas SVG de Workflows, Voiceprint Radial + Waveform `clip-path`, Rodapé Monumental `13.2vw` | [📋 METADATA](./styles/voicestudio.sh/METADATA.md) · [📘 Guia Completo](./styles/voicestudio.sh/GUIA-REPRODUCAO-DESIGN.md) · [🧰 Portable Kit](./styles/voicestudio.sh/portable-kit/) |
| **[`artor.app`](./styles/artor.app/)** | [`https://artor.app/`](https://artor.app/) | `2026-11-01` | **Warm Paper SaaS** — light por padrão com dark completo (`#f4f3ef` + tinta `#1a1a18` + acento laranja único `#e97a00`), sombras em camadas com hairline interna, app shell com painel flutuante | `Geist`, `Geist Mono` (`.woff2` inclusas) | Sombras multicamada `--sh-*`, nav pill e CTA de vidro (`backdrop-filter`), grão `feTurbulence`, keyframes `hero-frame-rise`/`nav-menu-in`, mapeamento shadcn completo (light/dark) | [📋 METADATA](./styles/artor.app/METADATA.md) · [📘 Guia Completo](./styles/artor.app/GUIA-REPRODUCAO-DESIGN.md) · [🧰 Portable Kit](./styles/artor.app/portable-kit/) |
| **[`minimals.cc`](./styles/minimals.cc/)** | [`minimals.cc/dashboard`](https://minimals.cc/dashboard) (template [Minimal](https://mui.com/store/previews/minimal-dashboard/) da MUI Store, v7.7 — **app autenticado**) | `2026-11-30` | **Clean Admin Dashboard** — neutros frios (`#1C252E` / `#637381` / `#919EAB`), verde único `#00A76F`, cards brancos raio 16 com sombra de 2 camadas, dark completo (`#141A21` / `#1C252E`), 6 presets de cor | `Public Sans` (UI), `Barlow` (display) (`.woff2` inclusas) | Vidro em popovers/drawers (paper 90% + brilhos radiais + `blur(20px)`), ícones de sidebar por `mask-image`, header com `blur(8px)`, **70 telas × light/dark**, **chat com 19 estados** (tablet/mobile), 221 ícones Iconify, gráficos SVG | [📋 METADATA](./styles/minimals.cc/METADATA.md) · [📘 Guia](./styles/minimals.cc/GUIA-REPRODUCAO-DESIGN.md) · [🧰 Kit](./styles/minimals.cc/portable-kit/) · [🖼️ Telas](./styles/minimals.cc/capture-output/screenshots/SCREENS.md) |

---

## 🏗️ Estrutura Padronizada de Cada Estilo

Toda captura salva dentro de [`styles/<dominio-do-site>/`](./styles/) **DEVE** seguir esta estrutura (pastas marcadas como *opcional* só existem quando fazem sentido):

```text
styles/<dominio-do-site>/
├── METADATA.md                  # Ficha técnica (URL, data, versão, estética, fontes, paleta, efeitos, LICENÇAS dos assets)
├── capture-metadata.json        # Manifesto estruturado em JSON (para scripts e LLMs)
├── GUIA-REPRODUCAO-DESIGN.md    # Receitas completas: tokens, componentes, layouts de tela, passo a passo
├── capture.config.json          # Config do tools/deep-capture usada na captura (permite refazer/atualizar)
├── capture.<tela>.config.json   # (opcional) Captura dedicada de uma tela com estados interativos (ex.: chat)
├── portable-kit/                # Kit independente pronto para copiar
│   ├── <site>-complete.css      # @font-face, :root light/dark, classes utilitárias, @keyframes
│   ├── theme/                   # (opcional) Tema na stack original (ex.: MUI createTheme), Tailwind/shadcn
│   └── components/              # Componentes descompilados / recriados
├── capture-output/              # Saída bruta do tools/deep-capture (NUNCA editar à mão)
│   ├── TOKENS.md · COMPONENTS.md · PICKS.md · ASSETS.md   # resumos legíveis (summarize.mjs)
│   ├── css-vars/<tema>.json     # variáveis CSS resolvidas + blocos originais + variáveis de componentes
│   ├── computed/<tema>.json     # estilos computados por componente + regras CSS de estado (:hover, selected, dark)
│   ├── picks/<tema>.json        # elementos específicos escolhidos por expressão (ex.: balão de chat)
│   ├── inventory.json · keyframes.css · fonts.json · assets-manifest.json · icon-names.json · variants.json
│   ├── screenshots/             # TODAS as telas: <tema>/<tela>.jpg, <tela>--full.jpg, <tela>--<estado>.jpg
│   │   └── SCREENS.md           # índice navegável tela × rota × tema
│   ├── variants/                # presets de cor, contraste, layouts de navegação, drawers abertos
│   └── <tela>/                  # (opcional) saída da captura dedicada (mesma estrutura acima)
├── dembrandt-output/            # (opcional) Saída do Dembrandt para páginas públicas
├── source-assets/               # Arquivos originais baixados do site-alvo
│   ├── fonts/                   # .woff2 efetivamente carregados
│   ├── svg/icons/<colecao>/     # ícones SVG inline (separados por coleção Iconify)
│   ├── svg/illustrations/       # ilustrações SVG inline
│   ├── svg/charts/              # gráficos renderizados em SVG (ApexCharts/Recharts…)
│   ├── svg/files/               # arquivos .svg referenciados (img, mask-image, background)
│   ├── css/ · js/ · img/        # (opcional) só quando a licença permitir redistribuir
└── previews/                    # (opcional) o estilo aplicado em projetos de teste
```

> ⚖️ **Licença dos assets — este repositório é público.** Antes de versionar `source-assets/`, classifique cada grupo no `METADATA.md`: fontes OFL e ícones open source (Iconify: Solar CC BY 4.0, Eva MIT, Mingcute/Carbon Apache 2.0…) podem ser redistribuídos com atribuição; **ilustrações, logos, fotos, ícones próprios e bundles JS de produtos/templates pagos não**. Esses ficam fora do git (`.gitignore` da captura) e servem só de referência local. Tokens, medidas, specs e screenshots de referência são o que se versiona.

---

## 🔬 Metodologia de Captura "Deep Extraction" (6 Fases)

Ferramentas de extração estática (como o [Dembrandt](https://github.com/dembrandt/dembrandt)) leem `getComputedStyle()` de uma página pública. Isso pega cores e tamanhos (~70% do design), mas perde:
- **Temas e variantes** (dark mode, presets de cor, contraste, layouts de navegação);
- **Estados** (`:hover`, selecionado, foco, desabilitado, menus/drawers abertos, digitação);
- **Telas atrás de login** e as dezenas de páginas internas de um app/dashboard;
- **Ícones, ilustrações e gráficos** (SVG inline), e os **nomes dos ícones** usados;
- Efeitos de JS: `<canvas>`, SVG SMIL, `onPointerMove` (`--mx`/`--my`), `@property` Houdini, máscaras, texturas `feTurbulence`.

A ferramenta do repositório **[`tools/deep-capture`](./tools/deep-capture/)** cobre os quatro primeiros itens automaticamente; a Fase 3 cobre os efeitos de JS.

---

### Fase 0: Reconhecimento (gera o `capture.config.json`)

Antes de capturar, abra o site num navegador (o agente pode usar o navegador embutido) e descubra:

| Pergunta | Como descobrir | Vai para |
| :--- | :--- | :--- |
| Stack e versão | `<script src>`, classes (`Mui*`, `chakra-*`, `data-slot`, `tw-`), `localStorage` (ex.: `app-settings.version`) | `METADATA.md` |
| Precisa de login? Como? | Formulário de demo pré-preenchido? Credencial pública? SSO? | `auth` (`prefilled-form`, `storage-state` com `--login`, ou `form` com variáveis de ambiente) |
| Como o tema muda? | Abra as configurações do app, troque o modo e compare `({...localStorage})` antes/depois e o atributo do `<html>` | `themes` |
| Quais telas existem? | Todos os itens do menu lateral **e** as rotas de detalhe/criação/edição de cada lista (`a[href]` nas páginas de lista) | `routes` (todas) |
| Que telas têm estados importantes? | Chat, kanban, calendário, mail, formulários, drawers, menus | `routes[].states` ou um `capture.<tela>.config.json` dedicado |
| Que configurações visuais existem? | Painel de settings: presets de cor, contraste, layout de nav, fontes, RTL | `variants` |
| Classes semânticas do DS | `document.querySelectorAll('[class*="prefixo__"]')` | `classPrefixes`, `probes.extra` |
| Coleções de ícones | `svg` com `iconify--<colecao>` | `iconPrefixes` |
| Licença | Página do produto (gratuito, open source, pago?) | Política de `source-assets/` |

**Regra:** capture **todas** as telas do menu, não só a principal. Telas com interação (ex.: chat) ganham captura dedicada com estados e breakpoints.

---

### Fase 1: Captura automatizada (`tools/deep-capture`)

```bash
cd tools/deep-capture && npm install && npx playwright install chromium
node capture.mjs ../../styles/<dominio>/capture.config.json          # todas as rotas × todos os temas + variantes + assets
node capture.mjs ../../styles/<dominio>/capture.<tela>.config.json   # captura dedicada de uma tela (estados, tablet, mobile)
node summarize.mjs ../../styles/<dominio>                            # gera TOKENS.md, COMPONENTS.md, PICKS.md, ASSETS.md
```

Saídas obrigatórias (detalhes no [README da ferramenta](./tools/deep-capture/README.md)):
1. **Tokens por tema** — `css-vars/<tema>.json` (resolvidos + blocos `:root`/`[data-*]` + variáveis de componentes).
2. **Estilos computados de cada componente** com contagem, rotas e **regras CSS de estado** — `computed/<tema>.json`.
3. **Todas as telas** em todos os temas (viewport + página inteira) e o índice `screenshots/SCREENS.md`. **As telas são parte do material** e ficam versionadas para consultas futuras.
4. **Estados interativos** (hover, menus, drawers, digitação, busca) e **breakpoints** (tablet/mobile) das telas-chave, com `picks` para elementos sem classe semântica.
5. **Variantes** do painel de configurações com as variáveis que mudam.

*Dembrandt (opcional):* para páginas públicas, `npx dembrandt <url> --save-output --output-dir ./styles/<dominio>/dembrandt-output --dtcg --design-md --extract-theme --shadcn --screenshots` gera tokens DTCG e mapeamento shadcn como segunda fonte.

---

### Fase 2: Assets — fontes, ícones e vetores

O `deep-capture` já faz (passo `assets`):
1. **Fontes:** baixa os `.woff2` de cada `@font-face` **efetivamente carregado** → `source-assets/fonts/` + `fonts.json` (família, peso, `unicode-range`, origem). `fonts.downloadAll: true` inclui fontes alternativas não usadas na tela (ex.: opções do seletor de fonte).
2. **Ícones:** salva cada `<svg>` de ícone visível, deduplicado e separado por coleção (`svg/icons/solar/`…), **e** extrai dos bundles JS (só em memória) a lista de nomes Iconify usados → `icon-names.json`. Para reproduzir, prefira os **nomes** (`@iconify/react`) aos arquivos.
3. **Vetores:** ilustrações SVG inline (`svg/illustrations/`), gráficos renderizados em SVG (`svg/charts/` — servem de referência de cores, espessuras e tipografia dos charts) e arquivos `.svg` referenciados por `<img>`, `mask-image` e `background-image` (`svg/files/` — ex.: ícones da sidebar aplicados como máscara).
4. **Raster:** só listados em `assets-manifest.json` (`downloadRaster: true` para baixar).
5. **CSS/JS originais:** apenas se a licença permitir; em produtos pagos, não salve bundles.

Para sites públicos sem a ferramenta, o caminho manual continua válido: `curl` do HTML → `.css` → `url(...woff2)`; valide com `file` que nenhum download é uma página 404.

---

### Fase 3: Auditoria de efeitos e comportamento

Inspecione `keyframes.css`, as regras de estado em `computed/` e (quando permitido) os bundles, procurando:

1. **`<canvas>` / WebGL** (`getContext`, `requestAnimationFrame`): função do loop, paleta, FPS, resposta ao ponteiro.
2. **SVG animado** (`<animate>`, `stroke-dasharray`, `pathLength`): vetores `d`, `keySplines`, durações.
3. **Ponteiro** (`onPointerMove`, `setProperty('--mx', …)`): variáveis injetadas e como o CSS as consome.
4. **Houdini e bordas cônicas** (`@property`, `conic-gradient`, `mask-composite`).
5. **Micro-interações** de hover/press (curvas de mola, indicadores deslizantes, ripples).
6. **Texturas e molduras** (`feTurbulence`, grids de pontos, cantoneiras, `backdrop-filter`).
7. **Visualização de dados** (biblioteca de charts, cores das séries, tooltip, grid, legendas).
8. **Comportamento de layout** (sidebar colapsável/mini, header com blur ao rolar, painéis redimensionáveis, drawers em mobile).

---

### Fase 4: Síntese — kit portátil e documentação

1. **`portable-kit/<site>-complete.css`**: `@font-face`, `:root` light + bloco dark, classes utilitárias e `@keyframes`.
2. **Tema na stack original** quando for um design system de biblioteca (ex.: `theme/` com `createTheme` do MUI) e/ou mapeamento Tailwind/shadcn.
3. **`components/`**: efeitos especiais e componentes-chave recriados (código próprio, nunca cópia de bundle pago).
4. **Documentação** na raiz da captura: `METADATA.md` (incluindo a tabela de licenças dos assets), `capture-metadata.json` e `GUIA-REPRODUCAO-DESIGN.md` com tokens, componentes com estados, **anatomia de cada tela-chave** (medidas, colunas, breakpoints) e checklist.
5. **Atualize o Catálogo** deste README.

---

### Fase 5: Validação visual

Aplique o kit num projeto de teste, capture as mesmas telas com o mesmo viewport e compare lado a lado com `capture-output/screenshots/`. Salve em `previews/`. Diferenças de cor/raio/sombra indicam token faltando.

---

### ✅ Checklist de completude da captura

- [ ] `capture.config.json` com **todas** as rotas do menu (e detalhe/criação/edição das listas)
- [ ] Temas light **e** dark capturados (conferir `html: dark` no log)
- [ ] `css-vars/<tema>.json` com paleta, tipografia, sombras, raio e variáveis de layout
- [ ] `computed/` cobrindo botões, inputs, cards, tabelas, navegação, chips/labels, tabs, menus, dialogs
- [ ] Estados (hover/selecionado/foco/desabilitado) presentes nas regras de estado
- [ ] Telas-chave com captura dedicada (estados + tablet + mobile)
- [ ] Variantes do painel de configurações
- [ ] Fontes `.woff2`, ícones (SVG + `icon-names.json`) e vetores salvos; licenças registradas
- [ ] `SCREENS.md`, `TOKENS.md`, `COMPONENTS.md`, `PICKS.md`, `ASSETS.md` gerados
- [ ] `METADATA.md`, `capture-metadata.json`, `GUIA-REPRODUCAO-DESIGN.md` e linha no Catálogo

---

## 🤖 Prompts Prontos para Usar com LLMs

### 📋 Prompt 1: Capturar um Novo Site ou App e Salvar Neste Repositório
Copie e envie para o agente:

> Quero capturar o design system completo de `https://EXEMPLO.COM` e salvá-lo em `styles/EXEMPLO.COM/`, seguindo as **6 fases da metodologia "Deep Extraction"** do `README.md`:
> 0. Faça o reconhecimento no navegador (login, como o tema muda, **todas** as rotas do menu e suas subpáginas, painel de configurações, coleções de ícones, licença) e escreva `styles/EXEMPLO.COM/capture.config.json`. *(Se houver login: use o formulário de demo pré-preenchido, ou eu faço o login com `--login`.)*
> 1. Rode `tools/deep-capture` (todas as rotas × light/dark + variantes) e, para as telas `TELA1, TELA2`, uma captura dedicada com estados interativos, tablet e mobile. Depois rode `summarize.mjs`.
> 2. Garanta fontes, ícones (SVG + nomes Iconify) e vetores (ilustrações, gráficos, arquivos `.svg`) em `source-assets/`, registrando a licença de cada grupo.
> 3. Audite keyframes, regras de estado e efeitos (canvas, SVG animado, ponteiro, Houdini, charts, comportamento de layout).
> 4. Gere `portable-kit/`, `METADATA.md`, `capture-metadata.json` e `GUIA-REPRODUCAO-DESIGN.md` (com anatomia das telas-chave) e atualize o Catálogo.
> 5. Se possível, valide aplicando num projeto de teste e salve em `previews/`.

---

### 🎨 Prompt 2: Aplicar um Estilo Deste Repositório em Outro Projeto Existente
Copie e envie para o agente:

> Quero aplicar o design system capturado em `styles/<ESTILO>/` (deste repositório) no meu projeto em `/caminho/do/meu/projeto`.
> 1. Leia `styles/<ESTILO>/METADATA.md`, `GUIA-REPRODUCAO-DESIGN.md` e os resumos em `capture-output/` (`TOKENS.md`, `COMPONENTS.md`, `PICKS.md`, `ASSETS.md`).
> 2. Use as telas de `capture-output/screenshots/SCREENS.md` como referência visual de cada página que eu for construir.
> 3. Copie as fontes de `source-assets/fonts/`, importe `portable-kit/<site>-complete.css` (ou o tema em `portable-kit/theme/`) e use os ícones pelos nomes de `icon-names.json`.
> 4. Respeite as licenças listadas no `METADATA.md` (não reutilize ilustrações/logos de produtos pagos).

### 🧩 Prompt 3: Reproduzir uma Tela Específica (ex.: Chat)
> Quero reproduzir a tela `chat` de `styles/<ESTILO>/` no meu projeto. Leia a seção da tela no `GUIA-REPRODUCAO-DESIGN.md`, o `capture-output/chat/PICKS.md` e as telas em `capture-output/chat/screenshots/SCREENS.md` (estados, tablet e mobile), e implemente com os tokens do kit.
