MAGIX FlipScout v0.3.0

Install: host these files on HTTPS, open the site in Chrome on Android, then choose Install app / Add to Home screen.

Includes graphite/green/orange redesign, Auto Hunt scanner controls, authorised HTTPS JSON feed connection, max buy price and minimum net profit filters, interval scans while app is open, profit calculator, watchlist, budget and marketplace search launchers.

Feed format: JSON array or {deals:[...]} or {items:[...]}. Each listing needs title, price, resale_value. Optional: id, url, source, category, fees, postage, other_costs. Optional Bearer token is sent in Authorization header. Net profit = resale_value - price - fees - postage - other_costs.

Important: PWA, not a compiled APK. No live marketplace feed is bundled. Use a source you own or are authorised to access. No marketplace scraping or bypassing access controls. Background scans are not guaranteed when closed; reliable 24/7 alerts need a hosted backend and push service.