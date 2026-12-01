# Mikonos ad kit
Shared toolkit for the Mikonos ad series.
- `node_modules/gsap` (GSAP 3.12.5, seekable timelines: build a paused timeline, then `seek(f)` = `tl.seek(f/30)`), CustomEase, MotionPathPlugin.
- Fonts via `@fontsource/*` (load with `<link rel="stylesheet" href="../kit/node_modules/@fontsource/anton/index.css">`): Anton, Bebas Neue, Playfair Display, DM Serif Display, Montserrat, Space Grotesk, Caveat. Local system fonts: Inter / Inter Display, Liberation Serif.
- `render.cjs`: stills and full renders (see header comment).
- `audio/`: synth scripts (numpy) + rendered 15 s tracks at 120 BPM (1 beat = 15 frames): `club.wav`, `greek.wav`, `xmas.wav`.
