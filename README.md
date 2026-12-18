# AI for TTRPG Game Masters

A free beginner manual for tabletop RPG Game Masters who want to use AI to prepare game sessions — without paying for a subscription, without creating an account, and without being talked down to.

Written in plain English, step by step, like a friend would explain it. No costly subscriptions. Works offline.

## What's inside

- **6 guides in Markdown** with copy-paste prompts: Getting Started, Plots & NPCs, Encounters & Session Summaries, World-Building, Printable Prep Sheets, and Ethical Guardrails (~3,900 words total)
- **A static HTML site** you can open in any browser, even without internet
- **Printable prep sheets** — four sheets you can fill out by hand or on a tablet
- **Ethical guardrails** for consent, safety, representation, and copyright at your table

## Who this is for

You're a good fit if:

- You're new to GMing and feel overwhelmed by prep
- You've been running games for a while but want to spend less time on paperwork
- You want to use AI but don't know where to start
- You run games for friends or a local group, not a professional audience

You don't need to be technical. If you can type into a search box, you can use the prompts in this guide.

## Getting started (the short version)

1. **Pick a free AI tool** — the free tier of Claude, ChatGPT, Gemini, or a local model like Ollama or LM Studio
2. **Give the AI context** — tell it your game system, character level, setting, tone, and any content to avoid
3. **Ask for one thing at a time** — a hook, an NPC, an encounter, or a session summary
4. **Review everything** — AI makes mistakes. You're the GM. Edit before you use it at the table.
5. **Print a prep sheet** — copy the useful bits onto paper or a tablet so your attention stays on the players

## The static site

Open `site/index.html` in any browser. No server needed for basic viewing. If you want the navigation links between pages to work, run a tiny local server:

```bash
python3 -m http.server 8000
# Then open http://localhost:8000
```

## Usage (copy-paste ready)

```bash
# 1. Serve the site locally (optional, for full navigation)
python3 -m http.server 8000

# 2. Run the automated tests offline
node --test tests/index.test.js
```

That's it. No `npm install`, no build step, no dependencies.

## Guides

| Guide | Markdown | HTML |
|-------|----------|------|
| Getting Started | `docs/01-getting-started.md` | `site/getting-started.html` |
| Plots & NPCs | `docs/02-plots-npcs.md` | `site/plots-npcs.html` |
| Encounters & Session Summaries | `docs/03-encounters-sessions.md` | `site/encounters-sessions.html` |
| World-Building | `docs/04-worldbuilding.md` | `site/worldbuilding.html` |
| Printable Prep Sheets | `docs/05-prep-sheets.md` | `site/prep-sheets.html` |
| Ethical Guardrails | `docs/06-ethical-guardrails.md` | `site/ethical-guardrails.html` |

## Printable prep sheets (standalone)

Open any of these in your browser and press Ctrl+P (or Cmd+P) to print:

- `prep-sheets/session-prep.html` — one page for hooks, NPCs, encounters, loot
- `prep-sheets/npc-sheet.html` — one page per NPC with voice, want, secret
- `prep-sheets/encounter-sheet.html` — one page per fight or challenge
- `prep-sheets/session-summary.html` — one page to record what happened after each game

## License

MIT License. See [LICENSE](LICENSE) for details.

Copyright (c) 2026 Asdale Dynamics, LLC.

## Credit

This project is maintained by Asdale Dynamics, LLC — a small company focused on beginner-friendly AI education, books, and practical tools. The writing style aims to be clear, warm, and polished: plain English, step by step, never condescending.

---

This project is educational material only. It is not affiliated with any game publisher or AI company. It does not collect personal data. It does not require an account. It works offline.
