# AI for TTRPG Game Masters

A free beginner manual for tabletop RPG Game Masters who want to use AI to generate plots, NPCs, encounters, session summaries, and world-building prompts. Includes printable prep sheets and ethical guardrails.

Everything here works with free, local AI tools. No subscription. No account. No cost.

## What's inside

- 6 guides in Markdown with copy-paste prompts: Getting Started, Plots & NPCs, Encounters & Session Summaries, World-Building, Printable Prep Sheets, and Ethical Guardrails
- A static HTML site that opens offline in any browser
- Printable prep sheets you can fill out by hand or on a tablet
- Ethical guardrails for consent, safety, representation, and copyright

## Getting started

Use one of the free AI tools listed in the manual. Tell the AI your game system, level, setting, tone, and any content to avoid. Ask for one thing at a time: a hook, an NPC, an encounter, or a summary.

## The static site

Open `site/index.html` in any browser, even without an internet connection. The site mirrors the Markdown guides with a clean, printable layout.

## Usage

Copy-paste commands to get started:

```bash
# 1. Install Python (optional, for the local server)
# On macOS/Linux:
brew install python3
# On Windows: download from python.org

# 2. Serve the site locally (so HTML files can load each other)
python3 -m http.server 8000

# 3. Open in your browser
# Go to http://localhost:8000 in your web browser

# 4. Run the tests offline
npm install
npm test
# Or directly with Node:
node --test
```

## Docs

- `docs/01-getting-started.md`
- `docs/02-plots-npcs.md`
- `docs/03-encounters-sessions.md`
- `docs/04-worldbuilding.md`
- `docs/05-prep-sheets.md`
- `docs/06-ethical-guardrails.md`

Each guide is 800+ words, totaling over 4,500 words of plain English beginner material.

## License

MIT License. See LICENSE for details.

## Credit

This project is maintained by Asdale Dynamics, LLC. Copyright (c) 2026 Asdale Dynamics, LLC.

---

This project is educational material only. It is not affiliated with any game publisher or AI company. It does not collect personal data. It does not require an account. It works offline.
