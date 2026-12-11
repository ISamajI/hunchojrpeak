---
tags: [ltgpeak, demo-site, pattern]
---
# Confirmation flags for demo sites

Keep one `needsConfirmation` block in the site config, with a boolean per unverified area (prices, reviews, stock photos, a whole service). While a flag is true the site shows a small visible "Demo" or "Owner to confirm" tag next to that content. When the owner confirms, flip the flag and rebuild; no copy hunting.

It keeps the demo honest enough to show the owner, and turns their feedback into a short checklist. First used on [[dream-bros-automotive]].
