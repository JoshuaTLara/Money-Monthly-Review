# Money Monthly Review Documentation

This folder is the starting point for project documentation.

## Project Snapshot

Money Monthly Review is a browser-only household finance review app built from the original Finance Sorter prototype. It lets a user drop in a bank CSV, preview the mapped columns, categorize transactions, save a month locally, and review summaries over time.

The app currently has no build step and no backend. It runs from static files:

- `index.html` contains the page shell, tabbed app views, templates, and script tags.
- `styles.css` contains the layout and visual design.
- `categories.js` contains the built-in keyword-to-category map.
- `script.js` contains CSV parsing, normalization, categorization, local saved months, backups, and rendering.

Financial data stays in the browser by default. Custom category rules and the current draft use `localStorage`. Saved months use IndexedDB, with a localStorage fallback if IndexedDB is unavailable.

## Documentation Map

- `docs/AI/README.md`: How the AI handoff docs are meant to be used.
- `docs/AI/SESSION_CONTEXT.md`: Current repo context for future AI sessions.
- `docs/CSV_FORMATS.md`: Supported bank CSV layouts and parser mappings.
- `docs/PROJECT_PURPOSE.md`: Why the app exists and what future changes should protect.
- `docs/FINANCE_SORTER_NEXT_IDEAS.md`: Product direction for the rebuild.
- `AGENT.md`: Operating guide for coding agents working in this repository.

## Run Locally

Because this is a static browser app, it can be opened directly in a browser. For the cleanest local testing flow, run a tiny static server from the repo root:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Then open:

```text
http://127.0.0.1:8000/index.html
```

If port `8000` is busy, use another local port.

## Monthly Workflow

The intended use is a simple monthly finance review:

1. Download the checking account CSV from the bank.
2. Open Money Monthly Review locally.
3. Drop the CSV into the upload area.
4. Preview the detected bank profile and mapped transaction rows.
5. Accept the import into the current monthly review.
6. Review uncategorized transactions first.
7. Assign categories manually, use `One-Time Expenses` for random monthly costs, and optionally save merchant keyword rules.
8. Add notes and a simple next step for the month.
9. Save the month locally.
10. Use History, Year, and Settings as needed.

The app also includes fake demo data so someone can try the workflow without using real transactions.

## Current Views

- `This Month`: Guided monthly ritual with focused Import, Categorize, Reflect, and Done stages.
- `Year`: Saved-month totals, simple trends, top categories, recurring merchant guesses, and saved month management.
- `History`: Conversation-ready monthly summaries with income, expenses, net, every expense category, expandable category transactions, notes, and gentle insights.
- `Settings`: Admin tools for rules, rule import/export, and JSON backup/restore.

Rules and backups are intentionally tucked into Settings because they are maintenance tasks, not the monthly review itself.

## Current This Month Flow

The monthly review follows four focused stages:

1. `Import`: Bring in a CSV or use demo data. CSV preview still happens before accepting rows into the review.
2. `Categorize`: Show only uncategorized expenses first, with quick category dropdowns, a one-time button for random costs, and an optional recurring-merchant rule form.
3. `Reflect`: Show where the money went, let the user expand categories to inspect transactions, and collect notes plus one next step.
4. `Done`: Save the month locally and offer copy/history actions.

The stepper is clickable. Users can revisit earlier available stages without losing the current draft; accepting a replacement import asks for confirmation before resetting categories and notes.

The month headline net card is designed to handle real-world large positive or negative values without the number spilling outside the card.

The full transaction table is still available as an expandable drawer, but it should not be the first thing a user has to face.

## Maintenance Notes

Update these docs when the app changes in ways a future contributor or AI assistant should know about:

- New file structure or dependencies.
- New CSV formats or parsing behavior.
- New category rule behavior.
- New local storage or backup behavior.
- Important bugs, assumptions, or decisions.
- Manual test steps that should be repeated after changes.

Do not commit real bank CSV files or private transaction data. Use fake samples when documenting parser behavior.
