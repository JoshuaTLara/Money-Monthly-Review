# Finance Sorter Next Ideas

This note is for a possible rebuild or new repository based on the original Finance Sorter idea.

## Short Version

The original app is a private monthly CSV sorter. A stronger next version could become a private monthly household finance review tool.

The heart of the idea:

> Help households who are ready to face their money turn a stressful monthly chore into a private, repeatable conversation.

The goal is not to teach every part of personal finance. The goal is to help people see where their money went, keep a simple monthly habit, and make better decisions together.

## Why This Could Matter

Money is a major source of stress for families, marriages, and individuals. Many people know they should track spending, but the process feels boring, shame-heavy, confusing, or too much work.

The original workflow came from a real household routine:

- Download monthly bank transactions.
- Print them.
- Categorize line by line.
- Add totals.
- Put the results on a whiteboard.
- Talk through spending, income, and what needs to change.

The app should preserve the best part of that rhythm while reducing friction.

## Product Positioning

Do not position this as just another budgeting app.

Better framing:

- Private monthly money review.
- Household spending review.
- Family accounting without the accountant.
- A local-first finance whiteboard.
- A calm way to answer, "Where did our money go?"

The product should feel practical, safe, and low-pressure.

## Core Values

- **Private:** Financial data stays on the user's device by default.
- **Simple:** A person should understand the workflow without training.
- **Local-first:** No account or bank connection required.
- **Repeatable:** The monthly review should become easier each time.
- **Correctable:** Users can fix categories and teach the app.
- **Honest:** The tool helps people see the truth without shaming them.
- **Shareable:** Safe enough to recommend to family and friends.

## Ideal User

This is for people who:

- Want to review spending once a month.
- Are willing to download a bank CSV.
- Prefer privacy over cloud sync.
- Want category totals without manually adding everything.
- Are trying to reduce stress, pay down debt, save, or control spending.
- May not want a full budgeting app, but do want more clarity.

It may not be for people who:

- Want automatic bank syncing.
- Want mobile-first daily budgeting.
- Already love their current finance app.
- Are not emotionally ready to look at their spending.

## Rebuild Concept

A next version could be:

> A private local-first monthly finance journal that imports bank CSVs, helps users categorize transactions, saves each month, and shows whiteboard-style summaries and trends over time.

## Recommended MVP Flow

1. **Open the app**
   - Clear privacy promise.
   - Option to try fake demo data.

2. **Import a CSV**
   - User chooses bank/profile if detection is uncertain.
   - App previews the detected columns before importing.

3. **Review uncategorized transactions**
   - Show uncategorized first.
   - Let user assign category.
   - Offer to remember merchant/category rules.

4. **Review category totals**
   - Income.
   - Expenses.
   - Net.
   - Category totals.

5. **Save the month**
   - User chooses month label, such as `May 2026`.
   - Store local month record.

6. **Whiteboard summary**
   - Clean summary that mirrors the original household whiteboard.
   - Good for discussing with a spouse, roommate, or family.

7. **Backup reminder**
   - "Your data is stored only in this browser. Download a backup file."

## Browser-Only Architecture

The browser can support more than the current app if storage is designed intentionally.

Use:

- `localStorage` for small preferences and simple category rules.
- `IndexedDB` for transaction history, saved months, summaries, notes, and larger local data.
- JSON export/import for backup and moving data between browsers/computers.

Important warning to users:

> Your data is stored only in this browser. If you clear browser data or switch devices, you may lose it unless you export a backup.

## Data To Store Locally

Possible local records:

- Saved months.
- Imported transactions.
- Category assignments.
- Merchant/category rules.
- Monthly category totals.
- Income totals.
- Expense totals.
- Net totals.
- Whiteboard notes.
- Monthly goals.
- Debt or savings progress, if added later.
- App settings.

## Useful Views

### Current Month Review

The main working view.

- Import status.
- Uncategorized count.
- Category totals.
- Transaction list.
- Assign category flow.

### Whiteboard View

The conversation view.

- Income.
- Expenses.
- Net.
- Top spending categories.
- Categories over budget or higher than usual.
- Notes for the month.
- Simple "what changed?" prompts.

### Year View

The reflection view.

- Category totals by month.
- Monthly income vs expenses.
- Average monthly spend by category.
- Highest/lowest months.
- Year-to-date totals.
- Recurring merchants/subscriptions.

### Rules View

The maintenance view.

- Merchant keyword rules.
- Category list.
- Edit/delete rules.
- Import/export rules.

### Backup View

The trust view.

- Export all local data.
- Import previous backup.
- Explain local storage clearly.

## Graph Ideas

Keep graphs simple and readable:

- Monthly expenses by category.
- Income vs expenses over time.
- Net by month.
- Top categories this year.
- Category trend line for groceries, gas, dining, etc.
- Subscription/recurring merchant list.

Avoid making the app feel like business analytics. This is a household tool.

## Features That Could Really Help

- Fake demo data so people can try it safely.
- Bank CSV profile selector when auto-detection fails.
- Preview import before saving.
- "Uncategorized first" review flow.
- Remember category rules.
- Export/import category rules.
- Export/import all local data.
- Save monthly review notes.
- Print or copy monthly summary.
- Compare current month to average month.
- Flag spending that is unusually high compared to past months.
- Show "ready to discuss" whiteboard view.

## Features To Avoid Early

Avoid these until the core flow is strong:

- User accounts.
- Bank account linking.
- Cloud sync.
- Mobile app.
- Complex budgeting methodology.
- Too many charts.
- Social features.
- Financial advice claims.
- Paid plans.
- Data collection or analytics around financial data.

## Privacy Promise

Suggested plain-language copy:

> Your financial data stays in your browser. This app does not upload your CSV or collect your transactions. If you want to keep your history safe, export a backup file.

## Family/Friend Research Questions

Useful questions before rebuilding too much:

- Do you currently review your finances monthly?
- If yes, how do you do it?
- If no, why not?
- Would you download a bank CSV if the tool felt private?
- Would you trust a browser tool if it clearly said nothing is uploaded?
- Would you rather use a downloadable app?
- What part of reviewing money feels most stressful?
- Would a demo with fake data help you understand it?
- Would a printable/shareable monthly summary be useful?
- Would you want to save history month to month?

## Possible New Repo Names

Working names:

- Household Money Review
- Family Finance Whiteboard
- Money Whiteboard
- Monthly Money Review
- Local Ledger
- Home Ledger
- Clear Month
- Where Did It Go
- Private Budget Review

The current name, Finance Sorter, is clear for the technical function. A rebuild may benefit from a name that speaks more to the household ritual.

## Suggested Roadmap

### Phase 1: Better Existing Flow

- Cleaner UI.
- Better import screen.
- Supported CSV profiles documented in-app.
- Uncategorized-first workflow.
- Whiteboard summary.
- Rule export/import.

### Phase 2: Local History

- Add IndexedDB.
- Save completed months.
- Month selector.
- Year-to-date summary.
- Backup/export all data.
- Restore/import backup.

### Phase 3: Insight Without Shame

- Compare this month to previous months.
- Show category averages.
- Detect recurring subscriptions.
- Show gentle "higher than usual" notes.
- Add monthly notes/goals.

### Phase 4: Shareable Trust

- Demo data.
- Public privacy explanation.
- Short guide for downloading bank CSVs.
- Better GitHub Pages landing experience.
- Optional installable PWA behavior.

## Design Feeling

The app should feel calm and practical, not flashy.

Good words:

- Clear.
- Local.
- Private.
- Monthly.
- Household.
- Review.
- Summary.
- Conversation.

Avoid:

- Shame.
- Over-optimization.
- Finance jargon.
- Startup-style dashboards.
- Anything that implies the app knows better than the household.

## The Big Architectural Choice

The next version does not need to become a traditional downloadable desktop app right away.

A good middle path:

> Build a local-first browser app with IndexedDB, backup/export, and optional PWA install later.

This keeps the low-friction sharing of a web app while allowing richer month-to-month history.

## North Star

The app should help someone go from:

> "I do not want to look at our money."

to:

> "We can sit down, look at the month, understand what happened, and choose the next right step."

