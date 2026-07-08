# Mimir Web

React + Redux Toolkit + Tailwind CSS on Vite — the corporate messenger UI
prototype for Mimir (secure internal chat for firms handling sensitive data,
with a built-in AI moderator).

## Stack

- React 18 + Vite
- Redux Toolkit + react-redux
- Tailwind CSS

## Run locally

```bash
npm install
npm run dev
```

Open the printed local URL (usually http://localhost:5173).

## Testing

A headless smoke test (`test-render.mjs`) mounts the real app in jsdom via
`vite-node` and exercises the main flows end-to-end: navigation between
sections, the login modal (wrong + correct credentials), sending a chat
message, toggling a setting, and the erase confirmation modal (including
closing it with Escape). It asserts on actual DOM/Redux state rather than
just checking that nothing throws.

```bash
npm run test:smoke
```

Run this after making changes to nav/modals/chat logic — it would have
caught, for example, a stale-closure bug in a form handler or a broken
click handler.

## Build

```bash
npm run build
npm run preview
```

## Structure

```
mimir-web/
├── public/
│   └── favicon.svg
├── src/
│   ├── app/
│   │   ├── store.js            # configureStore
│   │   └── hooks.js             # useAppDispatch, useAppSelector
│   │
│   ├── assets/
│   │   └── mimir-character.png  # the character medallion (rail logo + Mimir avatar)
│   │
│   ├── components/
│   │   ├── MimirPulse.jsx       # character medallion, used as rail logo & chat avatar
│   │   ├── NavRail.jsx          # left icon rail: Чат / Система / Профиль / Настройки / Стереть
│   │   ├── NordicDefs.jsx       # shared <pattern id="selbu"> definition (mount once)
│   │   ├── NordicPatternLayer.jsx  # faint nordic pattern overlay, reused in several panels
│   │   ├── GreenGlow.jsx        # ambient background glow
│   │   └── icons.jsx            # custom icon set (tree, branch-weave, skull, etc.)
│   │
│   ├── features/
│   │   ├── chat/
│   │   │   ├── chatSlice.js     # channels + per-channel message history
│   │   │   ├── ChatPage.jsx
│   │   │   ├── ChannelList.jsx
│   │   │   ├── MessageBubble.jsx
│   │   │   └── TypingIndicator.jsx
│   │   ├── navigation/
│   │   │   └── navigationSlice.js  # active section + login/erase modal state
│   │   ├── system/
│   │   │   ├── LoginModal.jsx   # gates the "Система" section (demo: admin/admin)
│   │   │   └── SystemPage.jsx
│   │   ├── settings/
│   │   │   └── SettingsPage.jsx
│   │   ├── profile/
│   │   │   └── ProfilePage.jsx
│   │   └── erase/
│   │       └── EraseModal.jsx   # destructive "Стереть" confirmation
│   │
│   ├── styles/
│   │   └── index.css            # Tailwind directives + switch/scrollbar/pin styles
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## Notes

- **Demo login**: the "Система" nav item opens a login modal.
  Credentials are hardcoded as `admin` / `admin` in `LoginModal.jsx` —
  replace with real authentication before shipping.
- **"Стереть"**: a destructive action pinned to the bottom of the nav rail,
  gated behind a confirmation modal. Currently just simulates the action
  (shows "Стёрто" for a second) — wire up the real wipe logic in
  `EraseModal.jsx`'s `handleConfirm`.
- **Design tokens** (colors, fonts) live in `tailwind.config.js` under
  `theme.extend`, so palette/typography changes should be made there rather
  than as one-off inline styles.
- **Tailwind opacity modifiers**: stick to values already in Tailwind's
  default opacity scale (5, 10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90, 95,
  100) when writing `bg-color/NN`-style classes. Arbitrary percentages like
  `/14` silently produced no CSS when built through Vite's PostCSS pipeline
  during development of this project (Tailwind CLI generated them fine in
  isolation, but `vite build` did not) — the affected spots were replaced
  with explicit named color tokens (`bronze-hover`, `danger-hover`,
  `danger-icon-bg`) in `tailwind.config.js` instead of relying on the slash
  syntax with non-standard values.
- Fonts (Spectral / Inter / JetBrains Mono) are loaded from Google Fonts in
  `index.html`. For an offline/self-hosted build, replace those `<link>` tags
  with local `@font-face` declarations.
