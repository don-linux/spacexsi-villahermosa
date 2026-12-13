# Font archive (Universal Sans)

Offline copies from `https://www.universalsans.com` (CDN), kept for comparison.

## Active in the app

`src/app/fonts/` uses the stock CDN cuts that match the old trial geometry and include Spanish accents:

- `UniversalSans-Text-Regular` (400)
- `UniversalSans-Text-Medium` (500)
- `UniversalSans-Display-Regular` (400)

Web: `.woff2`. Open Graph: Display `.ttf`.

## Folders

- `universal-sans-cdn/` — Text/Display weights, UI 400/650, preview + Ext for BuildID, charset samples
- `universal-sans-old-trial/` — previous `UniversalSansGrokTest-*-Trial.ttf` (67 glyphs, no accents)

## Notes

- Configurator trial download = Basic Latin only (no accents). Accents need a paid licence or these CDN stock/preview-Ext files.
- Preview (`US-Preview-*`) matches a custom BuildID and is variable; Ext files hold Latin-1 accents with `unicode-range`.
- Stock Text/Display geometry matched the old GrokTest trial (`o` advance 1214, same bbox).
- Licensing: Family Type. CDN files are for local development/preview; commercial production needs a proper licence.
