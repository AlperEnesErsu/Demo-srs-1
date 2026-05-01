# Maritime Assistant — eSRS Demo Dashboard

A maritime fleet management dashboard with full bilingual support (English / Turkish). Built with vanilla HTML, Tailwind CSS, and a custom i18n system — no build step required.

---

## Pages

| File | Description |
|------|-------------|
| `index.html` | Fleet Overview — KPI cards, global map, sync status panel |
| `pms.html` | PMS Approvals — job detail view, approve / clarify workflow |
| `inventory.html` | Inventory — master index, critical shortages, requisition queue |
| `sync.html` | Sync Control Center — delta feed, conflict resolution, telemetry |

---

## Project Structure

```
eSRSa/
├── maritime-dashboard/
│   ├── index.html       # Fleet Overview page
│   ├── pms.html         # PMS Approvals page
│   ├── inventory.html   # Inventory page
│   ├── sync.html        # Sync Control Center page
│   └── i18n.js          # Shared translation engine + profile panel
├── .gitignore
└── README.md
```

---

## i18n System

All translations live in `maritime-dashboard/i18n.js`.

### How it works

- Every translatable element carries a `data-i18n="key"` attribute (or `data-i18n-placeholder="key"` for inputs).
- On page load and on every language switch, `applyTranslations()` walks the DOM and replaces text content using the active language from `TRANSLATIONS`.
- JavaScript-generated content (dynamically built HTML, toast messages, button text) calls `t('key')` directly.
- The selected language is persisted in `localStorage` under the key `maritime_lang`.

### Adding a new translation key

1. Open `i18n.js`.
2. Add the key + English text inside `TRANSLATIONS.en { … }`.
3. Add the Turkish equivalent inside `TRANSLATIONS.tr { … }`.
4. Use `data-i18n="your_key"` in HTML, or `t('your_key')` in JavaScript.

### Switching language

Click the **profile avatar** (top-right) → Language → **English** or **Türkçe**.

---

## Running Locally

No build step needed. Open any HTML file directly in a browser:

```bash
# macOS / Linux
open maritime-dashboard/index.html

# Windows — run in PowerShell
start maritime-dashboard\index.html
```

Or drag `index.html` into a browser tab.

---

## Tech Stack

| Tool | Usage |
|------|-------|
| [Tailwind CSS](https://tailwindcss.com) (CDN) | Utility-first styling |
| [Material Symbols](https://fonts.google.com/icons) | Icon set |
| [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) | Display font |
| Vanilla JS | All interactivity and i18n |

---

## Features

- **Bilingual UI** — full English / Turkish toggle, zero reload
- **Profile panel** — language switch, theme indicator, user info
- **Fleet map** — clickable vessel pins with detail drawer
- **PMS workflow** — approve or request clarification with audit log
- **Inventory management** — filterable table, requisition modal, shortage alerts
- **Sync control** — delta feed, conflict resolution (keep ship / office / manual merge), live telemetry sparkline
- **Toast notifications** — all translated, type-aware (success / warning / error / info)
