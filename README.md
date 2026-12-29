# AI Cost Tracker

An offline, manual API cost tracker from OpenUsageLab. Open index.html in a modern browser. No installation, API key, or account required.

## First entry

1. Select **Preview sample data** to explore fictional examples. Exit the preview before entering your own data.
2. Choose **Log usage**. Enter a date, model, token counts and USD prices per million tokens from your provider.
3. Save the entry. Select a month to see spending by model and individual entries.

For example, 800,000 input tokens at $3 per million and 120,000 output tokens at $12 per million cost $3.84. Rates are stored per entry. For separate pricing tiers such as cached input, use a separate entry with the appropriate rate and avoid counting those tokens twice. Estimates exclude taxes, subscription fees and non-token charges.

## Backups and privacy

Entries stay in browser local storage. Anyone with access to that browser profile may see them. Use one tab at a time. Moving the HTML file, switching browsers, using private browsing or clearing site data can make records unavailable. Export regularly. JSON exports are unencrypted. Import replaces all months after confirmation. Export your old data first.

Example JSON file

```json
[{"date":"2026-01-01","model":"Atlas","input":800000,"output":120000,"inRate":3,"outRate":12}]
```

## Contributing

Run `node --test tracker.test.js` with Node.js 22 or newer. Keep the app offline and dependency-free. Include a test for changes to calculations or import validation. Use fictional usage records in issues and pull requests.
