# MAGIX FlipScout — scheduled alerts backend preparation

This is the deployment plan for always-on deal alerts. It is deliberately not described as live: the current Android app runs its timer only while open.

## What is required before activation

- A Cloudflare account and a Worker with a Cron Trigger (for example, every 15 minutes).
- A KV namespace for deduplication and last-seen listing IDs.
- Only authorised feed URLs or official marketplace API credentials. Never use scraping or bypass controls.
- A private notification destination (for example, a private webhook or a push provider account), with its token stored as a Worker Secret.
- A per-user budget, minimum net profit and score threshold. Do not put private feed tokens in the Android app.

## Scheduled workflow

1. Cron invokes the Worker.
2. The Worker fetches each authorised feed server-side, validates HTTPS and the expected JSON shape, and normalises title, source, listing URL, price, resale estimate, fees and postage.
3. It calculates estimated net profit, ROI, margin and a 0–100 score using the same documented rules as the app.
4. It discards listings outside the user's buy budget or minimum-profit/score thresholds.
5. It deduplicates listing IDs in KV and sends only new qualifying matches to the private notification destination.
6. It records scan time, source errors and counts without logging credentials or seller personal information.

## Safety and accuracy

- A listing's active asking price is not a verified resale value. Use a permitted completed-sales data source or clearly mark the resale figure as a user/feed estimate.
- Apply provider quotas, backoff, request timeouts, response-size limits and Cloudflare rate limiting.
- Keep all API keys, bearer tokens and notification credentials in Worker Secrets.
- Do not send seller contact details or unnecessary personal data to notification services.
- The app must display last successful scan time and source connection errors.

## Activation status

Not deployed. Activation requires the user's Cloudflare account, authorised feed/API access, KV namespace and chosen notification provider. eBay production approval is still pending. The existing foreground scanner remains available for configured authorised feeds.
