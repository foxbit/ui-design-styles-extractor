# Elementos específicos (picks) — Minimal UI — Chat (captura dedicada)

Specs de elementos sem classe semântica, coletados em cada estado da tela (`picks/<tema>.json`). Por elemento: variações visuais distintas, estado onde aparecem e regras de estado.

## chat-card

**light**

- 1060×680 “​​ Lucian ObrienYou: The waves c” — cor #1C252E · bg #FFFFFF · raio 16px · sombra #919EAB/20% 0px 0px 2px 0px, #919EAB/12% 0px 12px 24px -4px · h 680px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · position relative
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…

**dark**

- 1060×680 “​​ Lucian ObrienYou: The waves c” — cor #FFFFFF · bg #1C252E · raio 16px · sombra #000000/20% 0px 0px 2px 0px, #000000/12% 0px 12px 24px -4px · h 680px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · position relative
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…

## page-title

**light**

- 1060×36 “Chat” — cor #1C252E · h 36px · fonte 700 24px/36px Public Sans Variable · opac 1 · trans all · display block · flex-direction row · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 786×30 “Chat” — cor #1C252E · h 30px · fonte 700 20px/30px Public Sans Variable · opac 1 · trans all · display block · flex-direction row · position static
  - visto em: chat--tablet, chat--tablet-details-toggled, chat--mobile, chat--mobile-contacts-drawer, chat--tablet-contacts-drawer

  <details><summary>regras de estado</summary>

```css
@media (min-width: 900px) { & { font-size: 1.5rem; } }
@media (min-width: 0px) { & { margin-bottom: calc(3 * var(--spacing)); } }
@media (min-width: 900px) { & { margin-bottom: calc(5 * var(--spacing)); } }
```
  </details>

**dark**

- 1060×36 “Chat” — cor #FFFFFF · h 36px · fonte 700 24px/36px Public Sans Variable · opac 1 · trans all · display block · flex-direction row · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 786×30 “Chat” — cor #FFFFFF · h 30px · fonte 700 20px/30px Public Sans Variable · opac 1 · trans all · display block · flex-direction row · position static
  - visto em: chat--tablet, chat--tablet-details-toggled, chat--mobile, chat--mobile-contacts-drawer, chat--tablet-contacts-drawer

## contacts-panel

**light**

- 320×680 “​​ Lucian ObrienYou: The waves c” — cor #1C252E · borda R:1px solid #919EAB/20% · h 680px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans width 0.2s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction column · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 0×922 “​​ 0Lucian ObrienYou: The waves ” — cor #1C252E · h 922px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction column · position static
  - visto em: chat--tablet, chat--tablet-details-toggled, chat--mobile, chat--mobile-contacts-drawer, chat--tablet-contacts-drawer

  <details><summary>regras de estado</summary>

```css
@media (min-width: 0px) { & { display: none; } }
@media (min-width: 900px) { & { display: flex; } }
```
  </details>

**dark**

- 320×680 “​​ Lucian ObrienYou: The waves c” — cor #FFFFFF · borda R:1px solid #919EAB/20% · h 680px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans width 0.2s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction column · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 0×922 “​​ 0Lucian ObrienYou: The waves ” — cor #FFFFFF · h 922px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction column · position static
  - visto em: chat--tablet, chat--tablet-details-toggled, chat--mobile, chat--mobile-contacts-drawer, chat--tablet-contacts-drawer

## contacts-search

**light**

- 279×56 “​​” — cor #1C252E · raio 8px · pad 0px 0px 0px 14px · h 56px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · position relative
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…

  <details><summary>regras de estado</summary>

```css
&.Mui-disabled { color: var(--palette-text-disabled); cursor: default; }
@media (max-width: 599.95px) { & { line-height: 24px; } }
&.Mui-disabled .MuiInputAdornment-root * { color: var(--disabled-color); }
&.Mui-disabled .MuiInputBase-input { -webkit-text-fill-color: var(--disabled-color); }
&:hover .MuiOutlinedInput-notchedOutline { border-color: var(--palette-text-primary); }
@media (hover: none) { &:hover .MuiOutlinedInput-notchedOutline { border-color: rgba(var(--palette-common-onBackgroundChannel) / 0.23); } }
&.Mui-focused .MuiOutlinedInput-notchedOutline { border-width: 2px; }
&.Mui-focused .MuiOutlinedInput-notchedOutline { border-color: var(--palette-primary-main); }
```
  </details>

**dark**

- 279×56 “​​” — cor #FFFFFF · raio 8px · pad 0px 0px 0px 14px · h 56px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · position relative
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…

## contact-item

**light**

- 319×72 “Lucian ObrienYou: The waves cras” — cor #1C252E · bg #919EAB/16% · pad 12px 20px · h 72px · gap 16px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content flow-start · position relative
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 319×72 “Deja BradyYou: The scent of bloo” — cor #1C252E · pad 12px 20px · h 72px · gap 16px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content flow-start · position relative
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 279×40 “Information” — cor #637381 · bg #F4F6F8 · pad 8px 12px 8px 20px · h 40px · fonte 700 12px/18px Public Sans Variable uppercase · opac 1 · trans background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content space-between · position relative
  - visto em: chat, chat--top-of-thread, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message, chat--hover-contact…
- 319×72 “0Harrison SteinSent a photo2 hou” — cor #1C252E · bg #919EAB/8% · pad 12px 20px · h 72px · gap 16px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content flow-start · position relative
  - visto em: chat--hover-contact
- 319×64 “Jayvion Simon” — cor #1C252E · pad 12px 20px · h 64px · gap 16px · fonte 600 14px/22px Public Sans Variable · opac 1 · trans background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content flow-start · position relative
  - visto em: chat--search-contacts

  <details><summary>regras de estado</summary>

```css
&.Mui-disabled { pointer-events: none; cursor: default; }
@media print { & { print-color-adjust: exact; } }
&:hover { text-decoration: none; background-color: var(--palette-action-hover); }
@media (hover: none) { &:hover { background-color: transparent; } }
&.Mui-selected { background-color: rgba(var(--palette-primary-mainChannel) / calc(var(--palette-action-selectedOpacity))); }
&.Mui-selected.Mui-focusVisible { background-color: rgba(var(--palette-primary-mainChannel) / calc(var(--palette-action-selectedOpacity) + var(--palette-action-focusOpacity))); }
&.Mui-selected:hover { background-color: rgba(var(--palette-primary-mainChannel) / calc(var(--palette-action-selectedOpacity) + var(--palette-action-hoverOpacity))); }
@media (hover: none) { &.Mui-selected:hover { background-color: rgba(var(--palette-primary-mainChannel) / calc(var(--palette-action-selectedOpacity))); } }
```
  </details>

**dark**

- 319×72 “Lucian ObrienYou: The waves cras” — cor #FFFFFF · bg #919EAB/16% · pad 12px 20px · h 72px · gap 16px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content flow-start · position relative
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 319×72 “Deja BradyYou: The scent of bloo” — cor #FFFFFF · pad 12px 20px · h 72px · gap 16px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content flow-start · position relative
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 279×40 “Information” — cor #919EAB · bg #28323D · pad 8px 12px 8px 20px · h 40px · fonte 700 12px/18px Public Sans Variable uppercase · opac 1 · trans background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content space-between · position relative
  - visto em: chat, chat--top-of-thread, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message, chat--hover-contact…
- 319×72 “Harrison SteinSent a photo2 hour” — cor #FFFFFF · bg #919EAB/8% · pad 12px 20px · h 72px · gap 16px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content flow-start · position relative
  - visto em: chat--hover-contact
- 319×64 “Jayvion Simon” — cor #FFFFFF · pad 12px 20px · h 64px · gap 16px · fonte 600 14px/22px Public Sans Variable · opac 1 · trans background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content flow-start · position relative
  - visto em: chat--search-contacts

## contact-name

**light**

- 144×22 “Lucian Obrien” — cor #1C252E · h 22px · fonte 600 14px/22px Public Sans Variable · opac 1 · trans all · display block · flex-direction row · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…

**dark**

- 144×22 “Lucian Obrien” — cor #FFFFFF · h 22px · fonte 600 14px/22px Public Sans Variable · opac 1 · trans all · display block · flex-direction row · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…

## contact-preview

**light**

- 144×22 “You: The waves crashed against t” — cor #637381 · h 22px · fonte 400 14px/22px Public Sans Variable · opac 1 · trans all · display block · flex-direction row · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 55×19 “2 minutes” — cor #919EAB · h 18.8438px · fonte 400 12px/18.8571px Public Sans Variable · opac 1 · trans all · display block · flex-direction row · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 144×22 “She gazed up at the night sky, m” — cor #1C252E · h 22px · fonte 600 14px/22px Public Sans Variable · opac 1 · trans all · display block · flex-direction row · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…

**dark**

- 144×22 “You: The waves crashed against t” — cor #919EAB · h 22px · fonte 400 14px/22px Public Sans Variable · opac 1 · trans all · display block · flex-direction row · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 55×19 “7 minutes” — cor #637381 · h 18.8438px · fonte 400 12px/18.8571px Public Sans Variable · opac 1 · trans all · display block · flex-direction row · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 139×22 “She gazed up at the night sky, m” — cor #FFFFFF · h 22px · fonte 600 14px/22px Public Sans Variable · opac 1 · trans all · display block · flex-direction row · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…

## contact-time

## unread-dot

**light**

- 10×10  — cor #1C252E · bg #22C55E · raio 10px · h 10px · fonte 500 12px/12px Public Sans Variable · opac 1 · trans transform 0.225s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content center · position absolute · z-index 1
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 10×10  — cor #1C252E · bg #FFAB00 · raio 10px · h 10px · fonte 500 12px/12px Public Sans Variable · opac 1 · trans transform 0.225s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content center · position absolute · z-index 1
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 10×10  — cor #1C252E · bg #919EAB · raio 10px · h 10px · fonte 500 12px/12px Public Sans Variable · opac 1 · trans transform 0.225s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content center · position absolute · z-index 1
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 10×10  — cor #1C252E · bg #FF5630 · raio 10px · h 10px · fonte 500 12px/12px Public Sans Variable · opac 1 · trans transform 0.225s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content center · position absolute · z-index 1
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 8×8  — cor #1C252E · bg #00B8D9 · raio 50% · h 8px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display block · flex-direction row · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…

  <details><summary>regras de estado</summary>

```css
@media (forced-colors: active) { & { border: 1px solid buttonborder; } }
```
  </details>

**dark**

- 10×10  — cor #1C252E · bg #22C55E · raio 10px · h 10px · fonte 500 12px/12px Public Sans Variable · opac 1 · trans transform 0.225s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content center · position absolute · z-index 1
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 10×10  — cor #1C252E · bg #FFAB00 · raio 10px · h 10px · fonte 500 12px/12px Public Sans Variable · opac 1 · trans transform 0.225s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content center · position absolute · z-index 1
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 10×10  — cor #1C252E · bg #637381 · raio 10px · h 10px · fonte 500 12px/12px Public Sans Variable · opac 1 · trans transform 0.225s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content center · position absolute · z-index 1
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 10×10  — cor #1C252E · bg #FF5630 · raio 10px · h 10px · fonte 500 12px/12px Public Sans Variable · opac 1 · trans transform 0.225s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content center · position absolute · z-index 1
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 8×8  — cor #FFFFFF · bg #00B8D9 · raio 50% · h 8px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display block · flex-direction row · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…

## status-badge

**light**

- 10×10  — cor #1C252E · bg #22C55E · raio 10px · h 10px · fonte 500 12px/12px Public Sans Variable · opac 1 · trans transform 0.225s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content center · position absolute · z-index 1
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 0×0  — cor #FFFFFF · bg #FF5630 · raio 10px · pad 0px 6px · h 20px · fonte 500 12px/12px Public Sans Variable · opac 1 · trans transform 0.195s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content center · position absolute · z-index 1
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 10×10  — cor #1C252E · bg #FFAB00 · raio 10px · h 10px · fonte 500 12px/12px Public Sans Variable · opac 1 · trans transform 0.225s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content center · position absolute · z-index 1
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 10×10  — cor #1C252E · bg #919EAB · raio 10px · h 10px · fonte 500 12px/12px Public Sans Variable · opac 1 · trans transform 0.225s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content center · position absolute · z-index 1
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 10×10  — cor #1C252E · bg #FF5630 · raio 10px · h 10px · fonte 500 12px/12px Public Sans Variable · opac 1 · trans transform 0.225s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content center · position absolute · z-index 1
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 20×20 “8” — cor #FFFFFF · bg #FF5630 · raio 10px · pad 0px 6px · h 20px · fonte 500 12px/12px Public Sans Variable · opac 1 · trans transform 0.225s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content center · position absolute · z-index 1
  - visto em: chat--contacts-collapsed

  <details><summary>regras de estado</summary>

```css
@media (forced-colors: active) { & { border: 1px solid buttonborder; } }
```
  </details>

**dark**

- 10×10  — cor #1C252E · bg #22C55E · raio 10px · h 10px · fonte 500 12px/12px Public Sans Variable · opac 1 · trans transform 0.225s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content center · position absolute · z-index 1
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 0×0  — cor #FFFFFF · bg #FF5630 · raio 10px · pad 0px 6px · h 20px · fonte 500 12px/12px Public Sans Variable · opac 1 · trans transform 0.195s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content center · position absolute · z-index 1
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 10×10  — cor #1C252E · bg #FFAB00 · raio 10px · h 10px · fonte 500 12px/12px Public Sans Variable · opac 1 · trans transform 0.225s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content center · position absolute · z-index 1
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 10×10  — cor #1C252E · bg #637381 · raio 10px · h 10px · fonte 500 12px/12px Public Sans Variable · opac 1 · trans transform 0.225s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content center · position absolute · z-index 1
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 10×10  — cor #1C252E · bg #FF5630 · raio 10px · h 10px · fonte 500 12px/12px Public Sans Variable · opac 1 · trans transform 0.225s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content center · position absolute · z-index 1
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 20×20 “8” — cor #FFFFFF · bg #FF5630 · raio 10px · pad 0px 6px · h 20px · fonte 500 12px/12px Public Sans Variable · opac 1 · trans transform 0.225s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content center · position absolute · z-index 1
  - visto em: chat--contacts-collapsed

## avatar

**light**

- 48×48  — cor #1C252E · raio 50% · h 48px · fonte 500 18px/18px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · justify-content center · position relative
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 32×32  — cor #1C252E · borda 2px solid #FFFFFF · raio 50% · h 28px · fonte 500 18px/18px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · justify-content center · position absolute · z-index 9
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 32×32  — cor #1C252E · borda 2px solid #FFFFFF · raio 50% · h 28px · fonte 500 18px/18px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · justify-content center · position absolute
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 32×32  — cor #1C252E · raio 50% · h 32px · fonte 500 18px/18px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · justify-content center · position relative
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 96×96  — cor #1C252E · raio 50% · h 96px · fonte 500 18px/18px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · justify-content center · position relative
  - visto em: chat, chat--top-of-thread, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message, chat--hover-contact…

**dark**

- 48×48  — cor #FFFFFF · raio 50% · h 48px · fonte 500 18px/18px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · justify-content center · position relative
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 32×32  — cor #FFFFFF · borda 2px solid #141A21 · raio 50% · h 28px · fonte 500 18px/18px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · justify-content center · position absolute · z-index 9
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 32×32  — cor #FFFFFF · borda 2px solid #141A21 · raio 50% · h 28px · fonte 500 18px/18px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · justify-content center · position absolute
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 32×32  — cor #FFFFFF · raio 50% · h 32px · fonte 500 18px/18px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · justify-content center · position relative
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 96×96  — cor #FFFFFF · raio 50% · h 96px · fonte 500 18px/18px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · justify-content center · position relative
  - visto em: chat, chat--top-of-thread, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message, chat--hover-contact…

## conversation-header

**light**

- 740×72 “Lucian Obrienonline” — cor #1C252E · borda B:1px solid #919EAB/20% · pad 8px 8px 8px 20px · h 72px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 320×57 “​” — cor #1C252E · raio 8px · pad 9px 39px 9px 9px · h 57px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · position relative
  - visto em: chat--new-conversation, chat--new-conversation-recipients

  <details><summary>regras de estado</summary>

```css
&.Mui-disabled { color: var(--palette-text-disabled); cursor: default; }
@media (max-width: 599.95px) { & { line-height: 24px; } }
&.Mui-disabled .MuiInputAdornment-root * { color: var(--disabled-color); }
&.Mui-disabled .MuiInputBase-input { -webkit-text-fill-color: var(--disabled-color); }
&:hover .MuiOutlinedInput-notchedOutline { border-color: var(--palette-text-primary); }
@media (hover: none) { &:hover .MuiOutlinedInput-notchedOutline { border-color: rgba(var(--palette-common-onBackgroundChannel) / 0.23); } }
&.Mui-focused .MuiOutlinedInput-notchedOutline { border-width: 2px; }
&.Mui-focused .MuiOutlinedInput-notchedOutline { border-color: var(--palette-primary-main); }
```
  </details>

**dark**

- 740×72 “Lucian Obrienonline” — cor #FFFFFF · borda B:1px solid #919EAB/20% · pad 8px 8px 8px 20px · h 72px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 320×57 “​” — cor #FFFFFF · raio 8px · pad 9px 39px 9px 9px · h 57px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · position relative
  - visto em: chat--new-conversation, chat--new-conversation-recipients

## header-name

**light**

- 40×40  — cor #1C252E · h 40px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · position relative
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 10×10  — cor #1C252E · bg #22C55E · raio 10px · h 10px · fonte 500 12px/12px Public Sans Variable · opac 1 · trans transform 0.225s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content center · position absolute · z-index 1
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 91×22 “Lucian Obrien” — cor #1C252E · h 22px · fonte 600 14px/22px Public Sans Variable · opac 1 · trans all · display block · flex-direction row · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 91×22 “online” — cor #637381 · h 22px · fonte 400 14px/22px Public Sans Variable · opac 1 · trans all · display block · flex-direction row · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 0×19 “​” — cor #1C252E · fonte 400 16px/11px Public Sans Variable · opac 1 · trans all · display inline · flex-direction row · position static
  - visto em: chat--new-conversation, chat--new-conversation-recipients

  <details><summary>regras de estado</summary>

```css
@media (forced-colors: active) { & { border: 1px solid buttonborder; } }
```
  </details>

**dark**

- 40×40  — cor #FFFFFF · h 40px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · position relative
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 10×10  — cor #1C252E · bg #22C55E · raio 10px · h 10px · fonte 500 12px/12px Public Sans Variable · opac 1 · trans transform 0.225s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content center · position absolute · z-index 1
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 91×22 “Lucian Obrien” — cor #FFFFFF · h 22px · fonte 600 14px/22px Public Sans Variable · opac 1 · trans all · display block · flex-direction row · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 91×22 “online” — cor #919EAB · h 22px · fonte 400 14px/22px Public Sans Variable · opac 1 · trans all · display block · flex-direction row · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 0×19 “​” — cor #FFFFFF · fonte 400 16px/11px Public Sans Variable · opac 1 · trans all · display inline · flex-direction row · position static
  - visto em: chat--new-conversation, chat--new-conversation-recipients

## header-icon-button

**light**

- 36×36  — cor #637381 · raio 50% · pad 8px · h 36px · fonte 400 24px/normal Public Sans Variable · opac 1 · trans background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content center · position relative
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 26×26  — cor #637381 · raio 50% · pad 5px · h 26px · fonte 400 18px/normal Public Sans Variable · opac 1 · trans background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content center · position relative
  - visto em: chat, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-contact, chat--composer-typing…
- 4×4  — cor #637381 · raio 50% · pad 2px · h 4px · fonte 400 24px/normal Public Sans Variable · opac 1 · trans background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1) · display inline-flex · flex-direction row · align-items center · justify-content center · position relative
  - visto em: chat--new-conversation, chat--new-conversation-recipients

  <details><summary>regras de estado</summary>

```css
&.Mui-disabled { pointer-events: none; cursor: default; }
@media print { & { print-color-adjust: exact; } }
&:hover { background-color: var(--IconButton-hoverBg); }
@media (hover: none) { &:hover { background-color: transparent; } }
&.Mui-disabled { background-color: transparent; color: var(--palette-action-disabled); }
```
  </details>

**dark**

- 36×36  — cor #919EAB · raio 50% · pad 8px · h 36px · fonte 400 24px/normal Public Sans Variable · opac 1 · trans background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content center · position relative
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 26×26  — cor #919EAB · raio 50% · pad 5px · h 26px · fonte 400 18px/normal Public Sans Variable · opac 1 · trans background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content center · position relative
  - visto em: chat, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-contact, chat--composer-typing…
- 4×4  — cor #919EAB · raio 50% · pad 2px · h 4px · fonte 400 24px/normal Public Sans Variable · opac 1 · trans background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1) · display inline-flex · flex-direction row · align-items center · justify-content center · position relative
  - visto em: chat--new-conversation, chat--new-conversation-recipients

## messages-scroller

**light**

- 460×552 “Lucian, 5 hoursShe eagerly opene” — cor #1C252E · h 552px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · max-width 100% · display block · flex-direction row · position relative
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…

**dark**

- 460×552 “Lucian, 5 hoursShe eagerly opene” — cor #FFFFFF · h 552px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · max-width 100% · display block · flex-direction row · position relative
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…

## bubble

**light**

- 320×68 “She eagerly opened the gift, her” — cor #1C252E · bg #F4F6F8 · raio 8px · pad 12px · h 68px · fonte 400 14px/22px Public Sans Variable · opac 1 · trans all · max-width 320px · display flex · flex-direction column · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 320×68 “The old oak tree stood tall and ” — cor #1C252E · bg #C8FAD6 · raio 8px · pad 12px · h 68px · fonte 400 14px/22px Public Sans Variable · opac 1 · trans all · max-width 320px · display flex · flex-direction column · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…

**dark**

- 320×68 “She eagerly opened the gift, her” — cor #FFFFFF · bg #28323D · raio 8px · pad 12px · h 68px · fonte 400 14px/22px Public Sans Variable · opac 1 · trans all · max-width 320px · display flex · flex-direction column · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 320×68 “The old oak tree stood tall and ” — cor #1C252E · bg #C8FAD6 · raio 8px · pad 12px · h 68px · fonte 400 14px/22px Public Sans Variable · opac 1 · trans all · max-width 320px · display flex · flex-direction column · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…

## bubble-meta

**light**

- 55×19 “2 minutes” — cor #919EAB · h 18.8438px · fonte 400 12px/18.8571px Public Sans Variable · opac 1 · trans all · display block · flex-direction row · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 87×18 “Lucian, 5 hours” — cor #919EAB · h 18px · fonte 400 12px/18px Public Sans Variable · opac 1 · trans all · display block · flex-direction row · position static
  - visto em: chat--search-contacts, chat--contacts-collapsed
- 43×18 “4 hours” — cor #919EAB · h 18px · fonte 400 12px/18px Public Sans Variable · opac 1 · trans all · display block · flex-direction row · position static
  - visto em: chat--search-contacts, chat--contacts-collapsed

**dark**

- 55×19 “7 minutes” — cor #637381 · h 18.8438px · fonte 400 12px/18.8571px Public Sans Variable · opac 1 · trans all · display block · flex-direction row · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 87×18 “Lucian, 5 hours” — cor #637381 · h 18px · fonte 400 12px/18px Public Sans Variable · opac 1 · trans all · display block · flex-direction row · position static
  - visto em: chat--search-contacts, chat--contacts-collapsed
- 43×18 “4 hours” — cor #637381 · h 18px · fonte 400 12px/18px Public Sans Variable · opac 1 · trans all · display block · flex-direction row · position static
  - visto em: chat--search-contacts, chat--contacts-collapsed

## image-message

**light**

- 320×220  — cor #1C252E · raio 12px · h 220px · fonte 400 14px/22px Public Sans Variable · opac 1 · trans all · max-width 100% · display block · flex-direction row · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…

  <details><summary>regras de estado</summary>

```css
&:hover { opacity: 0.9; }
```
  </details>

**dark**

- 320×220  — cor #FFFFFF · raio 12px · h 220px · fonte 400 14px/22px Public Sans Variable · opac 1 · trans all · max-width 100% · display block · flex-direction row · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…

## message-actions

**light**

- 78×30  — cor #1C252E · pad 4px 0px 0px · h 30px · fonte 400 16px/24px Public Sans Variable · opac 0 · trans opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · position absolute
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 78×30  — cor #1C252E · pad 4px 0px 0px · h 30px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · position absolute
  - visto em: chat--hover-sent-message, chat--hover-received-message

**dark**

- 78×30  — cor #FFFFFF · pad 4px 0px 0px · h 30px · fonte 400 16px/24px Public Sans Variable · opac 0 · trans opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · position absolute
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 78×30  — cor #FFFFFF · pad 4px 0px 0px · h 30px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · position absolute
  - visto em: chat--hover-sent-message, chat--hover-received-message

## composer

**light**

- 460×56  — cor #1C252E · borda T:1px solid #919EAB/20% · pad 0px 8px · h 56px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · position relative
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 740×56  — cor #919EAB · borda T:1px solid #919EAB/20% · pad 0px 8px · h 56px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · position relative
  - visto em: chat--new-conversation, chat--new-conversation-recipients

  <details><summary>regras de estado</summary>

```css
&.Mui-disabled { color: var(--palette-text-disabled); cursor: default; }
@media (max-width: 599.95px) { & { line-height: 24px; } }
&.Mui-disabled .MuiInputAdornment-root * { color: var(--disabled-color); }
&.Mui-disabled .MuiInputBase-input { -webkit-text-fill-color: var(--disabled-color); }
```
  </details>

**dark**

- 460×56  — cor #FFFFFF · borda T:1px solid #919EAB/20% · pad 0px 8px · h 56px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · position relative
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 740×56  — cor #637381 · borda T:1px solid #919EAB/20% · pad 0px 8px · h 56px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · position relative
  - visto em: chat--new-conversation, chat--new-conversation-recipients

## composer-bar

**light**

- 460×608 “Lucian, 5 hoursShe eagerly opene” — cor #1C252E · h 608px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction column · position static
  - visto em: chat, chat--top-of-thread, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message, chat--hover-contact…
- 739×56  — cor #1C252E · borda T:1px solid #919EAB/20% · pad 0px 8px · h 56px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · position relative
  - visto em: chat--details-closed, chat--contacts-collapsed, chat--tablet, chat--tablet-details-toggled, chat--wide-1920, chat--tablet-contacts-drawer
- 740×56  — cor #919EAB · borda T:1px solid #919EAB/20% · pad 0px 8px · h 56px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · position relative
  - visto em: chat--new-conversation, chat--new-conversation-recipients

  <details><summary>regras de estado</summary>

```css
&.Mui-disabled { color: var(--palette-text-disabled); cursor: default; }
@media (max-width: 599.95px) { & { line-height: 24px; } }
&.Mui-disabled .MuiInputAdornment-root * { color: var(--disabled-color); }
&.Mui-disabled .MuiInputBase-input { -webkit-text-fill-color: var(--disabled-color); }
```
  </details>

**dark**

- 460×608 “Lucian, 5 hoursShe eagerly opene” — cor #FFFFFF · h 608px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction column · position static
  - visto em: chat, chat--top-of-thread, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message, chat--hover-contact…
- 739×56  — cor #FFFFFF · borda T:1px solid #919EAB/20% · pad 0px 8px · h 56px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · position relative
  - visto em: chat--details-closed, chat--contacts-collapsed, chat--tablet, chat--tablet-details-toggled, chat--wide-1920, chat--tablet-contacts-drawer
- 740×56  — cor #637381 · borda T:1px solid #919EAB/20% · pad 0px 8px · h 56px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · position relative
  - visto em: chat--new-conversation, chat--new-conversation-recipients

## details-panel

**light**

- 280×608 “Lucian ObrienCTOInformation1147 ” — cor #1C252E · h 608px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction column · position static
  - visto em: chat, chat--top-of-thread, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message, chat--hover-contact…

**dark**

- 280×608 “Lucian ObrienCTOInformation1147 ” — cor #FFFFFF · h 608px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction column · position static
  - visto em: chat, chat--top-of-thread, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message, chat--hover-contact…

## collapse-panels

**light**

- 279×160 “1147 Rohan Drive Suite 819 - Bur” — cor #1C252E · h 160px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans height 0.3s cubic-bezier(0.4, 0, 0.2, 1) · display block · flex-direction row · position static
  - visto em: chat, chat--top-of-thread, chat--hover-sent-message, chat--hover-received-message, chat--hover-contact, chat--composer-typing…
- 279×0 “1147 Rohan Drive Suite 819 - Bur” — cor #1C252E · fonte 400 16px/24px Public Sans Variable · opac 1 · trans height 0.3s cubic-bezier(0.4, 0, 0.2, 1) · display block · flex-direction row · position static
  - visto em: chat--details-sections-collapsed

**dark**

- 279×160 “1147 Rohan Drive Suite 819 - Bur” — cor #FFFFFF · h 160px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans height 0.3s cubic-bezier(0.4, 0, 0.2, 1) · display block · flex-direction row · position static
  - visto em: chat, chat--top-of-thread, chat--hover-sent-message, chat--hover-received-message, chat--hover-contact, chat--composer-typing…
- 279×0 “1147 Rohan Drive Suite 819 - Bur” — cor #FFFFFF · fonte 400 16px/24px Public Sans Variable · opac 1 · trans height 0.3s cubic-bezier(0.4, 0, 0.2, 1) · display block · flex-direction row · position static
  - visto em: chat--details-sections-collapsed

## file-thumbnail

**light**

- 40×40  — cor #1C252E · bg #F4F6F8 · raio 10px · h 40px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · justify-content center · position relative
  - visto em: chat, chat--top-of-thread, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message, chat--hover-contact…
- 40×40  — cor #1C252E · raio 10px · h 40px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · max-width 100% · display block · flex-direction row · position static
  - visto em: chat, chat--top-of-thread, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message, chat--hover-contact…
- 40×40  — cor #FFFFFF · raio 10px · h 40px · fonte 400 13.3333px/normal Public Sans Variable · opac 0 · trans opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content center · position absolute · z-index 9
  - visto em: chat, chat--top-of-thread, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message, chat--hover-contact…
- 24×24  — cor #1C252E · h 24px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · max-width 100% · display block · flex-direction row · position static
  - visto em: chat, chat--top-of-thread, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message, chat--hover-contact…

  <details><summary>regras de estado</summary>

```css
&.Mui-disabled { pointer-events: none; cursor: default; }
@media print { & { print-color-adjust: exact; } }
&:hover { backdrop-filter: blur(6px); background-color: rgba(var(--palette-grey-900Channel) / 64%); opacity: 1; }
```
  </details>

**dark**

- 40×40  — cor #FFFFFF · bg #28323D · raio 10px · h 40px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · justify-content center · position relative
  - visto em: chat, chat--top-of-thread, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message, chat--hover-contact…
- 40×40  — cor #FFFFFF · raio 10px · h 40px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · max-width 100% · display block · flex-direction row · position static
  - visto em: chat, chat--top-of-thread, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message, chat--hover-contact…
- 40×40  — cor #FFFFFF · raio 10px · h 40px · fonte 400 13.3333px/normal Public Sans Variable · opac 0 · trans opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction row · align-items center · justify-content center · position absolute · z-index 9
  - visto em: chat, chat--top-of-thread, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message, chat--hover-contact…
- 24×24  — cor #FFFFFF · h 24px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · max-width 100% · display block · flex-direction row · position static
  - visto em: chat, chat--top-of-thread, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message, chat--hover-contact…

## popover

**light**

- 320×368 “Jayvion SimonLucian ObrienDeja B” — cor #1C252E · bg #FFFFFF/90% · bgimg url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDE · raio 10px · sombra #919EAB/24% 0px 0px 2px 0px, #919EAB/24% -20px 20px 40px -4px · pad 4px · h 368px · fonte 400 16px/24px Public Sans Variable · opac 1 · backdrop blur(20px) · trans box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1) · display block · flex-direction row · position static
  - visto em: chat--new-conversation-recipients

**dark**

- 320×368 “Jayvion SimonLucian ObrienDeja B” — cor #FFFFFF · bg #1C252E/90% · bgimg url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDE · raio 10px · sombra #000000/24% 0px 0px 2px 0px, #000000/24% -20px 20px 40px -4px · pad 4px · h 368px · fonte 400 16px/24px Public Sans Variable · opac 1 · backdrop blur(20px) · trans box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1) · display block · flex-direction row · position static
  - visto em: chat--new-conversation-recipients

## menu-item

**light**

- 312×44 “Jayvion Simon” — cor #1C252E · raio 6px · pad 6px 8px · h 44px · fonte 400 14px/22px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · justify-content flow-start · position static
  - visto em: chat--new-conversation-recipients
- 312×44 “Ariana Lang” — cor #1C252E · raio 6px · pad 6px 8px · h 44px · fonte 400 14px/22px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · justify-content flow-start · position static
  - visto em: chat--new-conversation-recipients

**dark**

- 312×44 “Jayvion Simon” — cor #FFFFFF · raio 6px · pad 6px 8px · h 44px · fonte 400 14px/22px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · justify-content flow-start · position static
  - visto em: chat--new-conversation-recipients
- 312×44 “Ariana Lang” — cor #FFFFFF · raio 6px · pad 6px 8px · h 44px · fonte 400 14px/22px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · justify-content flow-start · position static
  - visto em: chat--new-conversation-recipients

## divider

**light**

- 320×680 “​​ Lucian ObrienYou: The waves c” — cor #1C252E · borda R:1px solid #919EAB/20% · h 680px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans width 0.2s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction column · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 279×61 “​” — cor #1C252E · borda 1px solid #919EAB/20% · raio 8px · pad 0px 8px · h 61px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1) · display block · flex-direction row · position absolute
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 740×72 “Lucian Obrienonline” — cor #1C252E · borda B:1px solid #919EAB/20% · pad 8px 8px 8px 20px · h 72px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 460×56  — cor #1C252E · borda T:1px solid #919EAB/20% · pad 0px 8px · h 56px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · position relative
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 740×56  — cor #919EAB · borda T:1px solid #919EAB/20% · pad 0px 8px · h 56px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · position relative
  - visto em: chat--new-conversation, chat--new-conversation-recipients
- 0×0 “​​ 0Lucian ObrienYou: The waves ” — cor #1C252E · borda R:1px solid #919EAB/20% · fonte 400 16px/24px Public Sans Variable · opac 1 · trans width 0.2s cubic-bezier(0.4, 0, 0.2, 1) · flex-direction column · position static
  - visto em: chat--tablet, chat--tablet-details-toggled, chat--mobile, chat--mobile-contacts-drawer, chat--tablet-contacts-drawer

  <details><summary>regras de estado</summary>

```css
@media (min-width: 0px) { & { display: none; } }
@media (min-width: 900px) { & { display: flex; } }
&.Mui-disabled { color: var(--palette-text-disabled); cursor: default; }
@media (max-width: 599.95px) { & { line-height: 24px; } }
&.Mui-disabled .MuiInputAdornment-root * { color: var(--disabled-color); }
&.Mui-disabled .MuiInputBase-input { -webkit-text-fill-color: var(--disabled-color); }
```
  </details>

**dark**

- 320×680 “​​ Lucian ObrienYou: The waves c” — cor #FFFFFF · borda R:1px solid #919EAB/20% · h 680px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans width 0.2s cubic-bezier(0.4, 0, 0.2, 1) · display flex · flex-direction column · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 279×61 “​” — cor #FFFFFF · borda 1px solid #919EAB/20% · raio 8px · pad 0px 8px · h 61px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1) · display block · flex-direction row · position absolute
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 740×72 “Lucian Obrienonline” — cor #FFFFFF · borda B:1px solid #919EAB/20% · pad 8px 8px 8px 20px · h 72px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · position static
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 460×56  — cor #FFFFFF · borda T:1px solid #919EAB/20% · pad 0px 8px · h 56px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · position relative
  - visto em: chat, chat--top-of-thread, chat--details-closed, chat--details-sections-collapsed, chat--hover-sent-message, chat--hover-received-message…
- 740×56  — cor #637381 · borda T:1px solid #919EAB/20% · pad 0px 8px · h 56px · fonte 400 16px/24px Public Sans Variable · opac 1 · trans all · display flex · flex-direction row · align-items center · position relative
  - visto em: chat--new-conversation, chat--new-conversation-recipients
- 0×0 “​​ 0Lucian ObrienYou: The waves ” — cor #FFFFFF · borda R:1px solid #919EAB/20% · fonte 400 16px/24px Public Sans Variable · opac 1 · trans width 0.2s cubic-bezier(0.4, 0, 0.2, 1) · flex-direction column · position static
  - visto em: chat--tablet, chat--tablet-details-toggled, chat--mobile, chat--mobile-contacts-drawer, chat--tablet-contacts-drawer
