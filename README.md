# AI Cost Tracker

[Open the calculator](https://openusagelab.github.io/ai-cost-tracker/) · [Give feedback](https://github.com/OpenUsageLab/ai-cost-tracker/issues)

How much would it cost to double your API traffic? Change **Calls / month** from 10,000 to 20,000. With the fictional example rates, the estimate rises from $120 to $240, putting you $90 over a $150 budget.

Replace the examples with your average tokens per call and prices per million tokens. The calculator treats each call as having the same average usage. Changing the estimate never adds an entry. The budget is for planning only and cannot stop API calls.

Use the browser version or download [index.html](https://raw.githubusercontent.com/OpenUsageLab/ai-cost-tracker/main/index.html) and open it locally. No account, installation or API key required. The app sends no usage records or analytics. GitHub hosts the web version and receives normal web requests. The web and downloaded versions have separate storage.

## Help test it

Try one workload and tell us [in an issue](https://github.com/OpenUsageLab/ai-cost-tracker/issues/new) what decision you were making and what was confusing or missing. Please use fictional numbers and omit API keys, invoices and private data.

## First entry

1. Select **Preview sample data** to explore fictional examples. Exit the preview before entering your own data.
2. Choose **Log usage**. Enter a date, model, token counts and USD prices per million tokens from your provider.
3. Save the entry. Select a month to see spending by model and individual entries.
4. Use **Edit** to correct a row or **Copy** to reuse its rates for another entry. Check the date before saving.

For example, 800,000 input tokens at $3 per million and 120,000 output tokens at $12 per million cost $3.84. Rates are stored per entry. For separate pricing tiers such as cached input, use a separate entry with the appropriate rate and avoid counting those tokens twice. Estimates exclude taxes, subscription fees and non-token charges.

## Backups and privacy

Entries stay in browser local storage. Anyone with access to that browser profile may see them. Use one tab at a time. Moving the HTML file, switching browsers, using private browsing or clearing site data can make records unavailable. Export regularly. JSON exports are unencrypted. Import replaces all months after confirmation. Export your old data first.

Example JSON file

```json
[{"date":"2026-01-01","model":"Atlas","input":800000,"output":120000,"inRate":3,"outRate":12}]
```

## Contributing

Run `node --test tracker.test.js` with Node.js 22 or newer. Keep the app offline and dependency-free. Include a test for changes to calculations or import validation. Use fictional usage records in issues and pull requests.
