# Tikora Ringtones

A standalone, browser-based library for original TIKORA ringtones. Includes a working catalog browser, audio preview, favorites, volume control, selection persistence, original WAV assets, and repository quality checks.

## Run locally

Requires Node.js 22 or newer.

```sh
npm start
```

Open `http://localhost:4173`. The app is static and has no runtime package dependencies.

## Included collection

Ten original ringtone melodies are committed under `assets/ringtones/`. Each is mono PCM 16-bit WAV at 22,050 Hz. The catalog records stable IDs, duration, codec, sample rate, and license. The audio is dedicated under CC0 1.0 Universal; see [LICENSE](LICENSE).

## Repository structure

- `index.html` — standalone library experience.
- `src/app.js` and `src/styles.css` — interactive catalog UI and responsive presentation.
- `src/catalog.js` — catalog lookup and filtering.
- `src/player.js` — browser audio preview, volume, and stop controls.
- `src/preferences.js` — selected ringtone, volume, repeat, vibration preference, and favorites.
- `assets/ringtones/` — ten original WAV assets.
- `catalog/catalog.json` — stable catalog metadata.
- `scripts/generate-original-audio.mjs` — reproducible audio generation.
- `scripts/validate-catalog.mjs` — metadata and media validation.
- `docs/` — architecture and acceptance criteria.

## Quality checks

```sh
npm run validate
npm test
npm run quality
```

## Device ringtone assignment

The browser experience previews and selects a ringtone; it does not silently change a phone's system ringtone. Actual assignment requires a supported native platform adapter and explicit operating-system/user action. iOS and Android have different ringtone installation rules. TIKORA host integration should reuse its existing authenticated account/session and preferences service; this standalone repository does not create a separate identity provider.
