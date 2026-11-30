# 🛰️ `deep-capture` — coletor de design system (público ou autenticado)

Script Playwright que faz, numa só passada e de forma reproduzível, tudo o que a Fase 1 e a Fase 2 da metodologia pedem:

| Saída | Arquivo / pasta | O que contém |
| :--- | :--- | :--- |
| **Tokens por tema** | `capture-output/css-vars/<tema>.json` | `resolved` (todas as variáveis CSS resolvidas no `<html>`), `blocks` (declarações originais por seletor — `:root`, `[data-color-scheme="dark"]`…), `scoped` (variáveis declaradas em componentes, ex.: `--layout-nav-vertical-width`) |
| **Estilos computados** | `capture-output/computed/<tema>.json` | Por seletor de componente (MUI, shadcn, genéricos e os `extra` do config): até 12 variações distintas de cor, fundo, borda, raio, sombra, padding, fonte, transição… com contagem, rotas onde aparecem e **as regras CSS de origem, incluindo `:hover`, `.Mui-selected`, `:focus`, `@media` e overrides de dark** |
| **Inventário** | `capture-output/inventory.json` | Contagem de classes de componentes por tela (`Mui*`, prefixo do DS, `iconify`…) — mostra o que cada tela usa |
| **Keyframes** | `capture-output/keyframes.css` | Todos os `@keyframes` carregados |
| **Fontes** | `source-assets/fonts/` + `capture-output/fonts.json` | `.woff2` de cada `@font-face` **efetivamente carregado** (família, peso, `unicode-range`, URL de origem) |
| **SVG inline** | `source-assets/svg/{icons/<set>,illustrations,charts}/` | Cada `<svg>` visível, deduplicado por hash: ícones (separados por coleção Iconify: `solar`, `eva`…), ilustrações e **gráficos** (ApexCharts/Recharts renderizam SVG) |
| **Arquivos vetoriais** | `source-assets/svg/files/` | `.svg` referenciados por `<img>`, `mask-image`, `background-image` (ex.: ícones da sidebar aplicados via máscara) |
| **Manifesto de assets** | `capture-output/assets-manifest.json` | Origem de cada SVG (rota, tema, classes, `currentColor`, tamanho) + imagens raster referenciadas (só URL, sem baixar) |
| **Nomes de ícones** | `capture-output/icon-names.json` | Nomes Iconify (`solar:home-2-bold-duotone`…) lidos dos bundles JS **em memória** — permite reproduzir com `@iconify/react` sem copiar SVGs |
| **Telas** | `capture-output/screenshots/<tema>/<tela>.jpg` (+ `--full.jpg`) | Viewport de todas as rotas em todos os temas + página inteira nos temas listados em `screenshot.fullPage` |
| **Índice das telas** | `capture-output/screenshots/SCREENS.md` | Tabela tela × rota × tema com links, para consulta futura |
| **Variantes** | `capture-output/variants/*.jpg` + `variants.json` | Presets de cor, contraste, layouts de navegação, drawers abertos… com as variáveis registradas de cada um |
| **Estados interativos** | `capture-output/screenshots/<tema>/<tela>--<estado>.jpg` | Por rota (`routes[].states`): cliques, hover, digitação, scroll e outros viewports (tablet/mobile), cada um com screenshot, estilos e vetores |
| **Picks** | `capture-output/picks/<tema>.json` | Elementos sem classe semântica escolhidos por expressão JS (ex.: balão de chat, ponto de não lido), medidos em cada estado, com regras CSS |
| **Resumos** | `TOKENS.md`, `COMPONENTS.md`, `PICKS.md`, `ASSETS.md` | Gerados por `summarize.mjs`: o que uma pessoa ou LLM lê primeiro |
| **CSS de tokens** | `portable-kit/<site>-tokens.css` | Gerado por `build-css.mjs`: `@font-face` + blocos light/dark + variáveis de layout resolvidas |

## Os 4 scripts

| Script | Faz |
| :--- | :--- |
| `capture.mjs <config>` | A captura (tudo acima) |
| `summarize.mjs <pasta> [config]` | Resumos Markdown legíveis a partir do JSON bruto |
| `dedupe-svg.mjs <pasta>` | Junta SVGs repetidos (mesmo desenho com `width`/`class`/`id` diferentes) e atualiza os manifestos — já embutido na captura, útil para capturas antigas |
| `build-css.mjs <pasta> <saida.css>` | CSS de tokens pronto para o `portable-kit/` |

## Instalação

```bash
cd tools/deep-capture && npm install && npx playwright install chromium
```

## Uso

```bash
node capture.mjs ../../styles/<dominio>/capture.config.json                 # captura completa
node capture.mjs ../../styles/<dominio>/capture.config.json --only=vars     # só tokens por tema (segundos)
node capture.mjs ../../styles/<dominio>/capture.config.json --only=screens  # só telas (+ índice)
node capture.mjs ../../styles/<dominio>/capture.config.json --only=index    # só regenera SCREENS.md
node capture.mjs ../../styles/<dominio>/capture.config.json --login         # login manual → salva .auth-state.json
node capture.mjs ../../styles/<dominio>/capture.chat.config.json            # captura dedicada de uma tela (estados)
node capture.mjs ../../styles/<dominio>/capture.chat.config.json --states=mobile,tablet   # refaz só esses estados
node summarize.mjs ../../styles/<dominio>                                   # TOKENS/COMPONENTS/PICKS/ASSETS.md
node summarize.mjs ../../styles/<dominio> capture.chat.config.json          # resumos da captura dedicada
node build-css.mjs ../../styles/<dominio> ../../styles/<dominio>/portable-kit/<site>-tokens.css
```

`--only` aceita uma lista: `tokens`, `screens`, `assets`, `variants`, `vars`, `index`. `--states` refaz só os estados listados (telas + picks), preservando o restante dos dados.

### Captura dedicada de uma tela (ex.: chat)

Telas que o projeto vai reproduzir merecem um config próprio (`capture.<tela>.config.json`, `outDir: "capture-output/<tela>"`) com uma rota e vários `states`:

```jsonc
{
  "routes": [{
    "name": "chat", "path": "/dashboard/chat?id=…",
    "pick": { "bubble": "[...document.querySelectorAll('.simplebar-content div')].filter(d => !d.children.length && getComputedStyle(d).backgroundColor !== 'rgba(0, 0, 0, 0)')" },
    "states": [
      { "name": "hover-sent-message", "actions": [{ "eval": "…marca o elemento com data-cap=sent…" }, { "hover": "[data-cap=\"sent\"]" }] },
      { "name": "composer-typing", "actions": [{ "fill": "input[name=\"chat-message\"]", "text": "Olá!" }] },
      { "name": "mobile", "viewport": { "width": 390, "height": 844 } },
      { "name": "new-conversation", "path": "/dashboard/chat" }
    ]
  }]
}
```

Ações: `click`, `hover`, `fill`+`text`, `press`, `eval` (JS na página), `scrollTop: [seletor, valor]`, `wait` (ms). Dica: quando o elemento não tem seletor estável, use `eval` para marcá-lo com um atributo (`data-cap`) e depois `hover`/`click` nesse atributo. **Confira as telas geradas**: um estado pode não fazer o que o nome diz (ex.: um painel que já começa aberto) — corrija o config e rode `--states=<nome>`.

## O arquivo `capture.config.json`

Fica na pasta do estilo (`styles/<dominio>/capture.config.json`) e é versionado junto — assim a captura pode ser refeita depois. Exemplo comentado (veja o real em [`styles/minimals.cc/capture.config.json`](../../styles/minimals.cc/capture.config.json)):

```jsonc
{
  "id": "exemplo.com",
  "siteName": "Exemplo",
  "baseUrl": "https://exemplo.com",
  "viewport": { "width": 1440, "height": 900 },
  "waitMs": 2500,                                   // espera extra após networkidle (gráficos animados)
  "screenshot": { "type": "jpeg", "quality": 80, "fullPage": ["light"] },

  // Autenticação (escolha um tipo)
  "auth": {
    "type": "prefilled-form",                       // demo com login já preenchido pelo site: só clica em submit
    "url": "/auth/sign-in", "waitFilled": "input[name=email], input[name=password]",
    "submit": "button[type=submit]", "successUrl": "/dashboard"
  },
  // "auth": { "type": "storage-state" }            // usa .auth-state.json gerado com --login (login feito por você)
  // "auth": { "type": "form", "url": "/login", "fields": { "input[name=email]": "CAPTURE_USER", "input[name=password]": "CAPTURE_PASS" } }
  //        └ valores lidos de variáveis de ambiente definidas por quem roda o script — nunca escreva senha no config

  // Como o app troca de tema: chaves de localStorage (com merge em JSON) e/ou atributo no <html>
  "themes": [
    { "name": "light", "localStorage": { "theme-mode": "light", "app-settings": { "__merge": { "mode": "light" } } } },
    { "name": "dark",  "localStorage": { "theme-mode": "dark",  "app-settings": { "__merge": { "mode": "dark" } } } }
  ],
  // alternativa: { "name": "dark", "htmlAttr": { "data-theme": "dark", "class": "dark" } }

  "routes": [ { "name": "dashboard", "path": "/dashboard" }, { "name": "chat", "path": "/chat", "fullPage": false } ],
  "classPrefixes": ["Mui", "minimal__", "iconify"],  // para o inventário
  "probes": { "extra": [".minimal__nav__item__root"], "replaceDefaults": false },
  "iconPrefixes": ["solar", "eva", "mingcute"],    // coleções Iconify a procurar nos bundles
  "iconMaxSize": 40,                                // SVG até 40px = ícone; maior = ilustração
  "fonts": { "downloadAll": false },               // true = baixa todos os @font-face (inclui subsets não usados)
  "downloadRaster": false,                          // true = baixa também png/jpg/webp referenciados

  "variants": [
    { "name": "primary-preset1", "route": "/dashboard", "localStorage": { "app-settings": { "__merge": { "primaryColor": "preset1" } } },
      "recordVars": ["--palette-primary-main"] },
    { "name": "drawer-settings", "route": "/dashboard", "click": "button[aria-label=\"Settings button\"]" }
  ]
}
```

### Como descobrir os valores do config (reconhecimento — Fase 0)

1. **Rotas:** abra o app logado e rode no console `[...new Set([...document.querySelectorAll('a[href^="/"]')].map(a => a.getAttribute('href')))]` em cada página de lista para achar as rotas de detalhe/criação.
2. **Troca de tema:** abra o painel de configurações do app, troque o modo e compare o `localStorage` antes/depois (`({...localStorage})`). Confira também o atributo do `<html>` (`data-color-scheme`, `data-theme`, `class="dark"`).
3. **Prefixos de classe:** `document.querySelectorAll('[class*="prefixo__"]')` — design systems maduros expõem classes semânticas estáveis (ex.: `minimal__nav__item__root`) que são melhores probes do que as classes hash (`css-1x0cr0q`).
4. **Coleções de ícones:** `[...new Set([...document.querySelectorAll('svg')].flatMap(s => [...s.classList]).filter(c => c.startsWith('iconify--')))]`.

## Regras de uso (segurança e licença)

- **Credenciais:** o script nunca guarda senha. `prefilled-form` só envia o que o próprio site preencheu; `form` lê de variáveis de ambiente; `storage-state` usa uma sessão que **você** criou com `--login`. O arquivo `.auth-state.json` está no `.gitignore` — nunca o versione.
- **Licença dos assets:** fontes Google/Fontsource (OFL) e ícones Iconify open source podem ser redistribuídos com atribuição. **Ilustrações, logos, imagens e bundles JS de templates pagos não** — o script baixa SVGs para referência e estudo, e o `METADATA.md` de cada captura deve registrar a licença de cada grupo de assets. Para reproduzir um template pago num produto, use tokens + nomes de ícones + as suas próprias ilustrações.
- **Bundles JS:** o script lê os bundles só em memória (nomes de ícones). Não salve bundles de produtos comerciais em `source-assets/js/`.
