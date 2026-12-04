# Mikonos ad series: shared brief (read fully before starting)

You are a senior motion designer at a top-tier agency. Mikonos is a Greek restaurant in Ewing, NJ.
Each ad is a 15-second vertical social video (Instagram Reels / TikTok / Stories), 1080x1920, 30 fps, 450 frames.
The bar is premium agency work: one big idea, bold kinetic type, strong contrast, confident motion
(anticipation, overshoot, stagger, motion blur via fast eases), nothing cramped, every cut on the beat.

## Current specials (use these names and prices exactly; do not invent other dishes or prices)
1. Kolokythakia Tiganita, $15: golden crispy Greek zucchini chips served with homemade tzatziki sauce.
2. Greek Grilled Chicken Breast with Vegetables & Lemon Potatoes, $28: tender grilled chicken breast, grilled seasonal vegetables, traditional Greek lemon potatoes. (Short form OK: "Greek Grilled Chicken".)
3. Garídes Lemonátes, $30: shrimp sautéed in a lemon, garlic, olive oil and white wine sauce, served over pasta.
4. Lemon Butter Garlic Salmon and Shrimp, $35: tender salmon and juicy shrimp in a rich lemon butter garlic sauce, over fluffy rice with fresh mixed vegetables. (Short form OK: "Salmon & Shrimp".)
Campaign line used in earlier ads: "Come try our specials before it's all out!!"

## Brand
- Colors: Aegean navy #0b2147, ink #050d1f, blue #1b56a6, whitewash #f7f3ea, flame #ff8a1f / #e8410f, gold #f2c46d, lemon #ffd84a, olive #cfe08a / #7fae3a.
- Motifs: Greek-key borders, arches, olives, lemons, Aegean blue/white. Draw all art in SVG/CSS (no photos, no stock images).
- End card must show: MIKONOS wordmark, mikonosrestaurant.us, (609) 883-9333. "Ewing, NJ" is fine. NO street address.

## Hard rules (legal/brand)
- No emoji anywhere in the video.
- Never promise or imply: discounts, "% off", "free", "on us", giveaways, events, opening hours, "tonight/open now", delivery, reservations/booking, gift cards, BYOB, catering.
- No invented reviews, ratings, quotes, sales numbers or stock counts. No staff/owner names. No other brands' logos or names (generic UI is fine: chat bubbles, receipts, boarding passes, phone notifications).
- Spell dish names exactly as above (accents on Garídes Lemonátes).

## Toolkit (`motion-studio/ads/kit/`, read its README.md; do not modify anything in kit/)
- GSAP 3.12.5: `<script src="../kit/node_modules/gsap/dist/gsap.min.js">` (+ CustomEase / MotionPathPlugin in the same dist folder). Build ONE paused master timeline and define
  `window.TOTAL=450; window.seek=f=>{ tl.seek(f/30,false); /* plus any per-frame procedural stuff */ }`. Every frame must be a pure function of f (no Date.now, no Math.random without a seeded PRNG, no CSS animations/transitions).
- Fonts: `<link rel="stylesheet" href="../kit/node_modules/@fontsource/<name>/index.css">` (or a weight file like `700.css`, `700-italic.css`). Available: anton, bebas-neue, playfair-display, dm-serif-display, montserrat, space-grotesk, caveat. Also system Inter / "Inter Display", "Liberation Serif". No Google Fonts / network fonts.
- Render: from `motion-studio/ads/`: `node kit/render.cjs <yourDir> --still 30 120 ...` writes stills into your folder; full render: `node kit/render.cjs <yourDir> <audio.wav> ../../outputs/<file>.mp4` (takes a few minutes; run it with a long timeout).
- Music: 120 BPM, 1 beat = 0.5 s = 15 frames, so beat n is frame 15n. Ready tracks in `kit/audio/`: `club.wav` (club beat: word hits on beats 0,1,2; big hit beat 3; riser beats 21-22; drop beat 23; end hit beat 27), `greek.wav` (bouzouki, same hit map), `xmas.wav` (Jingle Bells, public domain, same hit map). The scripts that made them (`beat.py`, `greek.py`, `xmas.py`, numpy) are there too: you may COPY one into your own folder and change melody/arrangement/hit map to fit your edit (write the .wav into your folder). Only use public-domain melodies or original ones. Cut your edit so big visual moments land on the track's hits.

## Process and quality bar
1. Put everything in your own folder `motion-studio/ads/<NN-slug>/` (reel.html, any audio script/wav). Do not touch other ad folders or outputs other than your own file.
2. Render stills at key frames, combine them into a contact sheet (ffmpeg hstack, scaled down), and LOOK at them. Fix any clipped/overflowing text, overlaps, typos, illegible contrast, empty dead frames. Iterate until it looks like premium agency work.
3. Full render to `outputs/mikonos-ad-<NN>-<slug>.mp4` (repo root `outputs/`). Then extract 4-6 frames from the actual mp4 and check them again.
4. Delete stills/contact sheets from your folder when done. Do NOT run git commands.
5. Report back: the concept in 2-3 sentences, the shot list with timings, the music used, the output path, and anything you were unsure about.

## Real dish photos (added Dec 4): `kit/photos/`
Shot by the client; use them as the hero visuals for these dishes, wherever the dish appears in your ad:
- `photos/zucchini-chips.jpg`: Kolokythakia Tiganita (zucchini chips on a white plate with a cup of tzatziki; steel counter, towel corner top-left)
- `photos/chicken.jpg`: Greek Grilled Chicken (rectangular plate: grilled veg skewers, chicken on spinach, lemon potatoes; a shoe and a red chair are visible at the very bottom; crop them out)
- `photos/salmon-shrimp.jpg`: Lemon Butter Garlic Salmon and Shrimp (oval plate: rice, salmon + shrimp with cherry tomatoes and dill, roasted zucchini)
- `photos/garides-lemonates.jpg`: Garídes Lemonátes (white bowl: spaghetti with shrimp, cherry tomatoes, herbs; steel counter top-left, a container top, a rubber mat and a shoe at the bottom; crop them out). Added later; replace the illustration with this photo.
The first three files are 2576x1932 stored with an EXIF rotation tag; they display portrait (about 1932x2576) in Chromium. garides-lemonates.jpg is 1320x1741, already portrait, lower resolution: do not display it wider than ~1300 px of its pixels (fine for a card or a 1080-wide frame without zooming in). Check the orientation in your stills.

Photo rules (client's rule, strict): keep the original photo quality.
- No blur, sharpening, upscaling, colour grading or CSS/SVG filters (no brightness/contrast/saturate/hue-rotate/blur/drop-shadow filter ON the image), no blend modes, no colour overlays or gradient washes on top of the food.
- Allowed: cropping (object-fit: cover / object-position), rounded corners, masks/shape reveals, borders/frames, box-shadow on the container, moving/rotating the whole photo, scale-in/push-in as long as the photo is never displayed larger than its native pixels (displayed width <= ~1900 px for a full-height crop; at 1080 wide you are fine up to about 1.7x zoom), text and graphics placed beside the photo or on their own solid panels/pills over the photo's edge.
- Crop out the towel, shoe, chair and counter clutter where you can; keep the plate and food the hero.
