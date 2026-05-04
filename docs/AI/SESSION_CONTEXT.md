# AI Session Context

Last updated: 2026-05-04

## Current Repo Purpose

Money Monthly Review is a local, browser-only household finance review app built from the original Finance Sorter idea. The user imports a bank CSV, previews the mapping, categorizes transactions, saves a monthly review locally, and uses History, Year, and Settings views to make the monthly money conversation easier.

The user cares about keeping the project understandable across AI sessions, so documentation should stay clear and up to date as work continues.

For product direction and emotional context, read `docs/PROJECT_PURPOSE.md` and `docs/FINANCE_SORTER_NEXT_IDEAS.md`. This app came from the user's monthly household finance routine: replacing printed transaction lists, manual categorization, whiteboard totals, and 1-2 hours of repetitive work with a faster private browser tool.

## Current File Structure

- `index.html`: Static page shell, guided monthly view, Year/History/Settings views, upload/drop zone, templates, and script tags.
- `styles.css`: App layout, responsive styling, print styling for History summaries, and component styles.
- `categories.js`: Built-in keyword category map exposed as `window.CATEGORIES`.
- `script.js`: Main app logic.
- `docs/README.md`: Documentation index.
- `docs/PROJECT_PURPOSE.md`: Purpose, origin, product values, and future-session guidance.
- `docs/FINANCE_SORTER_NEXT_IDEAS.md`: Product direction for the larger rebuild.
- `docs/CSV_FORMATS.md`: Supported bank CSV layouts and parser mappings.
- `docs/AI/README.md`: Instructions for AI handoff docs.
- `docs/AI/SESSION_CONTEXT.md`: This living context file.
- `AGENT.md`: Agent operating guide.

## App Behavior

- CSV files are parsed in the browser with PapaParse loaded from jsDelivr.
- The app detects supported CSV shapes in `detectProfile`.
- Imports show a preview with detected profile, manual profile selector, sample rows, issue count, and accept button.
- Rows are normalized to `{ Date, Amount, Description }`, then become review rows with `id` and `Category`.
- Positive amounts are categorized as `Income`.
- Negative amounts are matched against built-in and custom category keywords.
- Custom keyword rules are stored in `localStorage` under `customCategories`.
- The current unsaved review draft is stored in `localStorage` under `money-monthly-review-current`.
- Saved months are stored in IndexedDB database `money-monthly-review`, object store `months`, with a localStorage fallback.
- Users can assign selected transactions to categories manually and optionally save a merchant keyword rule.
- `One-Time Expenses` is a built-in category for random or irregular costs that should be categorized by hand without creating a recurring rule.
- The app includes fake demo transactions and fake saved demo months for trying History and Year views.
- Backup export/import uses JSON and includes saved months, custom rules, and the current draft.
- Primary navigation is `This Month`, `Year`, `History`, and `Settings`. Rules and Backup live under Settings so admin tasks do not compete with the monthly ritual.
- `This Month` uses a top stepper and focused stage views for `Import`, `Categorize`, `Reflect`, and `Done`.
- The stepper is clickable for available stages. Users can go backward through completed work, and forward only when the next stage is earned.
- `Import` keeps the CSV preview and accept step.
- `Categorize` shows uncategorized expense rows as an inbox with quick category dropdowns, a one-time button, and an optional inline rule form for recurring merchants.
- `Reflect` shows category totals with expandable transaction detail, plus notes and a next-step field.
- `Done` confirms the month was saved and offers copy/history actions.
- The full transaction table is still available as an expandable drawer during Categorize and Reflect. The default review flow emphasizes uncategorized transactions and reflection instead of making the table the main page.
- The hero net card must handle large positive or negative numbers. It uses a wider desktop grid column, no negative letter spacing, and container-relative number sizing so values like `-$6,495.52` stay inside the card.

## Supported CSV Profiles

Current detection supports:

- A legacy Wells Fargo 5-column no-header format described in code as `YourBank_NoHeader_5Cols`.
- The current Wells Fargo checking export with headers: `DATE`, `DESCRIPTION`, `AMOUNT`, `CHECK #`, `STATUS`.
- US Bank CSVs with headers.
- US Bank body rows without headers.

Unknown CSVs fall back to a best-effort mapping and should be reviewed in the import preview.

## Recent Changes

- 2026-05-04: Rebuilt the UI from a simple sorter into a static local-first monthly review app with tabbed Review, Whiteboard, Year, Rules, and Backup views.
- 2026-05-04: Added `One-Time Expenses` as a manual category, made rule creation clearly optional in Review, and changed Whiteboard from top categories only to every expense category so the full month is accounted for.
- 2026-05-04: Made Whiteboard expense categories expandable so users can inspect the transactions inside each category without leaving the summary view.
- 2026-05-04: Restyled the app to match the user's preferred Loveable mockup direction: sticky brand bar, serif display headings, pill tabs, softer green page background, larger cards, compact metric tiles, and more polished review/rules/backup surfaces.
- 2026-05-04: Added Lucide icons through the static page and call `lucide.createIcons()` after renders so static and dynamically generated controls/cards show real SVG icons.
- 2026-05-04: Reworked navigation and UX around the monthly ritual: `This Month`, `Year`, `History`, `Settings`; added Import/Categorize/Reflect/Save stepper; promoted Net as the month headline; moved Rules and Backup into Settings; and made the transaction table expandable.
- 2026-05-04: Implemented the Loveable ritual mockup model: top nav with This Month/Year/History plus settings, April-style ritual hero, persistent Net card, focused Import/Categorize/Reflect/Done stage screens, History month cards, and simplified Settings summaries.
- 2026-05-04: Tightened the Categorize stage with a direct `One-time` action, optional inline recurring-merchant rule creation, and saved-state checking so `Done` only appears when the current draft still matches the saved month.
- 2026-05-04: Made the This Month stepper navigable so users can revisit Import, Categorize, Reflect, and Done without losing the draft; accepting a new import now confirms before replacing current categories and notes.
- 2026-05-04: Fixed the hero net card so large negative monthly net values stay inside the card by widening the card column and using container-aware number sizing.
- 2026-05-04: Added `styles.css` and removed inline CSS from `index.html`.
- 2026-05-04: Added import preview, fake demo data, manual CSV profile selection, current-review drafts, saved months through IndexedDB, whiteboard summaries, year trends, recurring merchant guesses, rules import/export, and full backup/restore.
- 2026-05-04: Expanded built-in category keywords for common groceries, dining, utilities, shopping, home, medical, income, and subscriptions.
- 2026-05-04: Added support for the newer Wells Fargo checking CSV layout after Wells Fargo changed its export format. The new layout has headers and maps date from column 0, description from column 1, and amount from column 2.
- 2026-05-04: Added documentation for supported CSV layouts, local testing, and privacy rules for real bank exports.
- 2026-05-04: Added a small privacy-focused `.gitignore` that ignores real financial exports while allowing intentional fake samples in `docs/samples/`.
- 2026-05-04: Added `docs/PROJECT_PURPOSE.md` to preserve the app's origin, privacy-first values, monthly household finance workflow, and future product direction.

## Local Testing Notes

The app can be served locally from the repo root:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8000/index.html`.

If that port is busy, use another local port.

## Known Quirks

- There are no automated tests yet.
- PapaParse is still loaded from jsDelivr, so CSV import depends on that script being reachable unless PapaParse is vendored later.
- Lucide is loaded from unpkg for UI icons. If offline support becomes important, vendor both PapaParse and Lucide locally.
- The Year view uses simple local calculations and recurring merchant guesses. It is intentionally gentle and should not become financial advice.
- Keyword matching is normalized and word-boundary based. Be careful with merchant names that include punctuation or short tokens.
- Saved months use browser storage. Users still need JSON backups if they clear browser data, switch browsers, or switch computers.

## Working Preferences

- Keep the app browser-only unless the user asks for a backend or build system.
- Keep edits small and easy to understand.
- Prefer clear documentation over heavy process.
- Do not include real bank data, account numbers, or private transaction exports in the repo.

## Useful Manual Test

After changing app behavior:

1. Open `index.html` in a browser or use the local server from `docs/README.md`.
2. Click `Try demo data`.
3. Confirm the import preview shows transactions and category guesses.
4. Accept the import into Review.
5. Confirm uncategorized transactions appear first.
6. Assign a transaction to an existing category and save a keyword rule from the inline rule form.
7. Use the row-level `One-time` button on a random expense and confirm it moves to `One-Time Expenses` without creating a rule.
8. Confirm the monthly stepper and categorized progress update.
9. Click back to Import, Categorize, and Reflect from the stepper and confirm the current draft remains intact.
10. Open/close the transaction drawer and confirm the table is not the main default focus.
11. Save the month and confirm Done appears.
12. Confirm a large positive or negative net amount stays inside the hero net card.
13. Confirm History shows every expense category, including `Uncategorized` if any remain.
14. Expand a History category and confirm its transaction dates, descriptions, and amounts are visible.
15. Add sample saved months and confirm Year view has totals/trends.
16. Go to Settings, export rules, and export a full backup JSON.
17. Reload and confirm custom rules and saved months still appear.

## Next Likely Improvements

- Add lightweight automated tests for normalization, profile detection, categorization, summaries, and backup parsing.
- Consider vendoring PapaParse or documenting the CDN dependency more visibly.
- Add a small in-app guide for downloading CSVs from supported banks.
- Add edit-in-place support for saved month notes without reopening the Review draft.
- Add more CSV profiles only when real redacted examples show a need.
