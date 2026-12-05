MAGIX FlipScout v0.4.1 (development)

Frontend: GitHub Pages / installable PWA.
Live eBay UK search: Cloudflare Worker proxy using the official eBay Buy Browse API.
Other feeds: existing authorised HTTPS JSON feed connector remains available.

DEPLOY THE EBAY CONNECTION
1. Create an eBay developer account and an Application access key (Client ID and Client Secret). Enable Buy Browse API access for production.
2. Create a Cloudflare Worker.
3. Paste the contents of worker.js into the Worker editor and deploy it.
4. In Worker Settings > Variables and Secrets, add EBAY_CLIENT_ID and EBAY_CLIENT_SECRET as Secrets.
5. In FlipScout > Settings, paste the Worker URL into "eBay API Worker URL" and save.
6. Open Auto Hunt, enter a search term and tap "Find live eBay listings".

SECURITY
The eBay client secret stays in Cloudflare Worker secrets and is never placed in the app. Do not paste API secrets into GitHub or the app. The Worker exposes read-only search results and uses eBay OAuth client credentials. Apply Cloudflare rate limiting before public/high-volume use.

DATA LIMITS
This integration returns current active fixed-price eBay UK listings, not sold/completed prices. It does not claim to calculate verified resale value or net profit from active asking prices. eBay API access is subject to developer approval, API terms and quotas.
Facebook Marketplace, Vinted and Gumtree should only be integrated through an approved partner/API or authorised feed; this app does not scrape or bypass access controls.
The existing custom HTTPS JSON feed connector remains available. Expected format: array or {deals:[...]} or {items:[...]}; each item should include title, price and resale_value.


DEAL SCORING (v0.4.1 development)
The profit calculator and authorised JSON feed scanner estimate net profit, ROI and sale margin, then assign a 0–100 deal score. The score is a screening aid, not a guarantee. Feed listings must include a resale_value estimate; fees, postage and other_costs should be supplied where known. The estimate is only as reliable as the supplied figures. Check completed/sold prices and the actual marketplace fees before buying.

MARKETPLACE STATUS
All eight marketplace buttons are manual search shortcuts. Only the eBay Browse API connector has been prepared for live API use, and it remains inactive until eBay production access is approved and the Cloudflare Worker is deployed. The other seven marketplaces are not live-connected.

APK BUILDS
GitHub Actions now runs when android/, index.html, worker.js, manifest.webmanifest or the workflow changes. The Android package is a WebView wrapper around the hosted app; an internet connection is required to load the hosted interface and feeds.
