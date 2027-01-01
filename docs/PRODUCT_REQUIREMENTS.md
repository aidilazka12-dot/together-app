# Approved product scope

Together is a private mobile-first family PWA for a husband and wife. V0.8.0 covers the navigable bilingual shell, appearance preferences, simulated profiles, development and isolated UAT dashboard and module previews, typed contracts, PWA assets, tests and development UAT foundation. The workflows below describe the approved product across releases. Preview links do not perform transactions.

## Home
Greet the current person. Show weekly consistency for husband, wife and shared habits. Offer check-in, goals, product entry and receipt import. Refresh the inventory summary, expiry and low-stock lists and consistency after relevant changes.

## Habits and goals
Create, edit and delete personal or shared habits with custom native emojis. Support daily and weekly targets, multiple daily completions where applicable, dated activity and history. Provide personal and shared goals with editable progress. Avoid rankings and punitive missed-day cues.

## Home inventory
Include groceries, personal care, skincare, makeup, household supplies and custom categories with names and emojis. Products can be personal or shared with uploaded photos, location, price, exact quantities in configurable units or estimated remaining percentages, unopened backup counts and configurable low thresholds. Record printed expiry, opening date and period after opening per batch. Use the earliest applicable deadline. Preserve unknown deadlines. Support opening a backup, recording partial or complete waste, estimating waste value, searching and filtering.

## Smart shopping
Use a shared list with existing product selection and live typo-tolerant suggestions. “shmpoo” should suggest Shampoo. Link by stable product ID. Require explicit confirmation for possible duplicate creation, warn about duplicate purchases and recommend low stock. Purchases update stock once even if a receipt is imported later.

## Receipts
Accept photos of physical supermarket receipts and digital e-commerce receipts as images or PDFs. Extract merchant, date, reference, products, quantities and prices for editable review. Match products and remember aliases. Exclude non-inventory charges. Prevent duplicates, retain receipt history, keep unknown expiry unknown and require explicit confirmation before atomic idempotent stock updates. OCR provider selection remains open.

## Family review
Show weekly consistency, products finished, estimated household waste, unopened backup value and waste history. Support weekly personal reflections and history plus individual reminder preferences.

## Privacy and operations
Separate accounts belong to a private household. Support configurable personal habit and goal visibility, shared household inventory, real-time synchronization, private receipt and photo storage, secure server policies and scheduled notifications. Enforce access on the server for every data path.

## Development and isolated preview UAT
Provide guided cases, Pending, Pass and Fail states, issue capture, consolidated report, independent sample reset and full test reset. Exclude fixtures and tools from production.
