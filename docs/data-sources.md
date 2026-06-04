# Data Sources

## Source Strategy

| Source | MVP ingestion | Revenue basis | Notes |
| --- | --- | --- | --- |
| Stripe | Official API scaffold and CSV fallback | Actual | Charges, invoices, payments, refunds, and fees affect actual revenue. Payouts are reconciliation only. |
| Patreon | OAuth scaffold and CSV fallback | Expected until bank match | Member values and tiers indicate expected revenue only. |
| Substack | CSV import first | Expected until bank match | Paid subscriber exports indicate expected revenue only. |
| Bank | CSV import first | Cash and expenses | Bank transactions establish real deposits, expenses, duplicate checks, and reconciliation. |
| Meta | Graph API scaffold and CSV snapshots | Not revenue | Facebook and Instagram metrics feed audience, content, and attribution only. |
| Audience CSV | Manual snapshots | Not revenue | Used when official APIs are not connected. |

## Live Data Rules

- Live exports stay outside Git in ignored folders such as `imports/live/`,
  `data/live/`, `bank-exports/`, `stripe-exports/`, `patreon-exports/`,
  `substack-exports/`, `meta-exports/`, and `audience-exports/`.
- Repo samples must be synthetic and obvious mock data.
- Customer emails should be hashed or excluded before import fixtures are
  created.

## Connector Sync Runs

Each connector sync should record:

- connector name
- run status
- start and finish timestamps
- records seen
- records imported
- error summary

Sync runs are local-first during MVP and can later move to scheduled jobs.
