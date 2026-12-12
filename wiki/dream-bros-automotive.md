---
tags: [client, ltgpeak, demo-site, detailing]
source: Setmore booking page, MapQuest, Instagram (checked 2026-12-11)
---
# Dream Bros Automotive

Mobile auto detailing in Miami, FL. Phone (305) 748-1633. Listed at 335 NE 25th St, Miami 33137 (Yelp and MapQuest say Miami Beach 33139). Open daily 9 to 6. Books through Setmore. Instagram @dreambrosautomotive. Tagline on their logo: "It all starts with a dream".

- Site source: `dream-bros-automotive/` in this repo. Update steps are in its README.
- Signature interactions: logo intro with headlights, inspection-light hero, live price guide, tint simulator with Florida limits.
- Unconfirmed items are gated by [[confirmation-flags-for-demo-sites]].
- Open question: whether they tint windows at all. Nothing public says so.

## Live demo (2026-12-12)

- Demo build is live at https://dream-bros-automotive-demo.military-jet.workers.dev (banner + noindex, clean logo intro).
- An older claimed deploy at https://dream-bros-automotive-demo.round-cheese.workers.dev still shows the previous intro and can be deleted.
- Deployed by `wrangler deploy --temporary` from the "Deploy Dream Bros demo to Cloudflare" GitHub Actions workflow (manual trigger), then claimed into Henry's Cloudflare account, so it no longer expires.
- An earlier temporary deploy (octagonal-town) expired unclaimed after 60 minutes.
- To update the claimed site in place, add `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` as repo secrets and rerun the workflow; without them a rerun creates a new temporary address. See [[confirmation-flags-for-demo-sites]] for what the demo banner means.
