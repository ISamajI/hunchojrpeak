# Holiday Edition: shared brief addendum (read after kit/BRIEF.md)

The client wants **every ad holiday themed** for the season and **slower pacing**.
In the last cut, the dishes switched too fast to read the text or see the food.
Everything in BRIEF.md still applies: hard rules, exact dish names and prices, photo rules, no emoji, and end-card contents.

## 1. Pacing (most important)
- **Dish hold:** each dish (photo, name, price, description) must sit **fully on screen and settled, with nothing moving over it, for at least 3.0 s (90 frames)**. Count from the moment the last text element finishes animating to the start of its exit.
  - Slow gentle motion during the hold is fine, e.g. a slow photo push-in under native resolution, or drifting snow behind.
  - Exits stay quick and punchy; only the hold gets longer.
- **Total length:** expect about **22–26 s** (660–780 frames). Set `TOTAL` accordingly; `kit/render.cjs` reads `TOTAL` automatically.
- **Other holds:**
  - The "Come try our specials before it's all out!!" closing line should be readable for at least 2 s.
  - The end card holds for at least 2 s.
  - The intro can stay snappy, under about 2.5 s.
- **Beat grid:** stay on the 120 BPM grid (1 beat = 15 frames). A 4.5 s dish slot is 9 beats, and 4 s is 8 beats.

## 2. Holiday look
Make it unmistakably the holiday season while still clearly Mikonos (navy, gold, whitewash, Greek key).

**Ideas to pick from (not all at once):**
- Falling snow (deterministic, seeded)
- Twinkling string lights along an edge
- Gold and red ornaments
- Pine or olive-branch garland (olive and laurel garlands tie Greek and holiday)
- Ribbon and bows, gift tags, warm bokeh
- Gold foil sparkle, a frosted-glass card edge
- A Santa hat tipped on a letter of MIKONOS

Palette additions: holiday red #c8102e/#8d0a20, pine #1f5a3a/#2e7d4f, plus the existing gold #f2c46d.

**Copy (pick and adapt, keep it short):**
- "Happy Holidays from Mikonos"
- "Kalá Christoúgenna" (Greek for Merry Christmas)
- "Holiday Specials"
- "Season's Eatings"
- "Treat yourself this season"
- "Holiday plates are here"

The core CTA **"Come try our specials before it's all out!!"** must stay in every ad.

**Copy rules, still banned:** no "tonight", events or parties, hours, gift cards, catering, reservations, delivery, discounts, "free" or "on us". Don't claim the dishes are holiday-only or limited editions, and don't invent anything.

**Photos:** decorations may frame the photo (a garland around the frame, a bow on the corner of the card, snow falling *behind* the card). Nothing goes on top of the food: no snow, lights, sparkle or text crossing a photo.

## 3. Music
Holiday music, re-timed to the new length and the new hit points. Use only public-domain melodies, written out note by note in numpy:
- Jingle Bells
- Deck the Halls
- We Wish You a Merry Christmas
- O Christmas Tree (O Tannenbaum)
- God Rest Ye Merry Gentlemen
- Joy to the World
- Up on the Housetop

For the Greek-flavoured ads, a bouzouki or plucked-string timbre playing a carol over sleigh bells works well.

- Starting points: `kit/audio/xmas.py` and the ad's own existing `.py`.
- Set the duration from `TOTAL` (N = SR * TOTAL / 30) and land hits on the new cut points.
- Use loudness similar to the current ads and fade out over the last 0.5 s.
- Each ad uses a **different carol or arrangement** from its siblings (assigned below) so the set doesn't sound identical.

## 4. Process
- Work only in your ad's folder.
- Check settled stills with `node kit/render.cjs <dir> --still <frames...>` (run from motion-studio/ads/).
- Specifically check each dish hold, for:
  - no text or decorations over the food
  - no clipped or overlapping text
- Render to the same output path as before: `../../outputs/mikonos-ad-NN-slug.mp4`.
- Delete stills when done and don't run git.
- Report:
  - new duration
  - per-dish hold in seconds
  - what holiday elements you added
  - the carol you used
  - anything doubtful
