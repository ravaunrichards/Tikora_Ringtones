# Tikora Ringtones

Original ringtone library for TIKORA. This repository owns the ringtone catalog, source audio assets, preview and preference modules, and release validation.

## Included audio

Ten original WAV ringtones are committed under `assets/ringtones/`. Each file is mono PCM 16-bit at 22,050 Hz. The catalog records duration, format, sample rate, license, and release status.

All included melodies were generated specifically for this repository and are dedicated under **CC0 1.0 Universal**. See [LICENSE](LICENSE).

## Repository layout

- `assets/ringtones/` — released original WAV files.
- `catalog/catalog.json` — stable IDs and asset metadata.
- `src/catalog.js` — stable catalog lookup and filtering.
- `src/player.js` — browser preview and stop controls.
- `src/preferences.js` — selection, volume, repeat, vibration, and favorites.
- `scripts/generate-original-audio.mjs` — reproducible WAV generator.
- `scripts/validate-catalog.mjs` — asset and metadata validation.
- `tests/` — automated tests.

## Development

Requires Node.js 22 or newer.

```sh
npm run validate
npm test
npm run quality
```

Regenerate the original source audio with `npm run generate:audio`. Review generated files and rerun validation before committing them.

## Playback and device assignment

Preview is supported in browsers that expose the Web Audio API. A browser cannot silently change a phone's system ringtone. Actual device assignment requires a supported native/platform adapter and explicit operating-system permission and user action. TIKORA integration must reuse the existing TIKORA identity and session; this repository does not create a separate login.
