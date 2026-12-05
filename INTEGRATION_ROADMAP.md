# MAGIX FlipScout marketplace integration roadmap

Target: FlipScout v0.4.x, Android-first, GBP, £50 starter budget.

## Current implementation

- Deal scoring is now built into the profit calculator and authorised-feed scanner. It estimates net profit, return on buy cost (ROI), sale margin and a 0–100 score using the supplied resale estimate, fees and postage.
- Feed matches are sorted by score and require a resale estimate; the UI labels the result as an estimate, not verified sold-price evidence.
- The settings screen now distinguishes eBay approval/deployment pending from the seven marketplaces that currently have manual search only.
- The eBay Worker CORS policy now permits the hosted FlipScout origin rather than every website. Add Cloudflare rate limiting before public/high-volume use.
- GitHub Actions now rebuilds the APK when the web app, Worker or manifest changes.

- The Android app is a lightweight WebView shell that loads the hosted GitHub Pages app. It therefore needs an internet connection to load the app and marketplace results.
- The web app includes a manual search shortcut for all eight requested marketplaces: eBay, Facebook Marketplace, Vinted, Gumtree, Etsy, Amazon, OnBuy and Shpock.
- eBay UK has a Cloudflare Worker connector prepared for the official eBay Buy Browse API. It requires an eBay developer application with production Browse API access and Worker secrets.
- A generic authorised HTTPS JSON feed connector supports manual feed configuration and in-app periodic checks while the app is open.
- The app does not scrape marketplace pages or bypass login, bot controls, rate limits or access restrictions.

## Integration matrix

| Marketplace | First integration route | Current status |
|---|---|---|
| eBay UK | Official Buy Browse API through the Cloudflare Worker | Connector code prepared; production credentials/access and deployment required |
| Facebook Marketplace | Meta-approved partner/API/feed, if available for the intended listing use case | Manual search link only; partner access required |
| Vinted | Written-authorised API or partner feed | Manual search link only; no scraping/bot workaround |
| Gumtree | Approved partner feed/API or licensed data provider | Manual search link only; access to confirm |
| Etsy | Official Etsy Open API, within approved app/commercial-use permissions | Manual search link only; app approval/permissions required |
| Amazon UK | Official Amazon Creators API / eligible Associates access | Manual search link only; eligibility and approved use required |
| OnBuy | Official OnBuy partner/seller API or approved feed | Manual search link only; confirm partner access and endpoint scope |
| Shpock | Written-authorised partner API/feed | Manual search link only; access to confirm |

## Delivery sequence

0. Implement and validate the deal scoring and connection-status UI (completed in this update).

1. Finish eBay UK sandbox and production approval; deploy the Worker with secrets stored as Worker secrets, never in the app or repository.
2. Add server-side request validation, rate limiting, caching, monitoring and an allowlist for the app's API endpoints before public use.
3. Normalise every provider response into one internal deal format: marketplace, listing ID, title, URL, current price, currency, condition, postage, location (when lawfully supplied), observed time and source.
4. Add connectors one at a time only after written/API access is confirmed. Each connector must document scopes, quotas, attribution, retention and permitted commercial use.
5. Add an always-on scheduled backend only where provider terms permit it. The current browser timer is foreground-only and is not a 24/7 background scanner.
6. Add resale-price evidence from an authorised completed-sales source. Active asking prices must not be presented as verified resale values.
7. Calculate estimated net profit using buy price + postage + marketplace fees + selling fees + packaging + other costs. Show assumptions and confidence; never label estimates as guaranteed profit.
8. Add alerts, deduplication, saved searches, budget controls and a per-marketplace connection/status screen.
9. Test API errors, empty results, rate limits, duplicate listings, stale listings, invalid currency and Android WebView behaviour before release.

## Release acceptance checks

- Manual search links work for all eight marketplaces and are clearly labelled as external/manual searches.
- An unavailable or unapproved provider is shown as “Not connected”, not as live.
- No provider secrets appear in the Android app, HTML, JavaScript, Git history or client logs.
- Automatic checks show their last-run time and whether the app is foreground-only or server-scheduled.
- Deal cards distinguish active asking prices from verified completed-sale evidence.
- Profit calculations disclose fee/postage assumptions and remain within the user's configured buying budget.

## Security and compliance guardrails

Use official APIs, approved partner feeds or data licences only. Do not scrape private or logged-in marketplace pages, evade anti-bot measures, rotate identities to defeat limits, or harvest personal seller information. Respect provider terms, rate limits, attribution and deletion/retention requirements.
