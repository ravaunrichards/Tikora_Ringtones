# Ringtone repository architecture

## Ownership

This repository owns the original ringtone WAV files, their catalog metadata, browser preview module, preference helpers, validation, and release documentation. It does not own TIKORA authentication, user records, or the phone operating system's ringtone settings.

## Browser preview

The player loads the selected catalog asset, decodes it with Web Audio, caches decoded buffers, and exposes stop and live-volume controls. Playback must begin from a user gesture to comply with browser audio policies. The player does not claim to set the system ringtone.

## Preferences contract

`src/preferences.js` stores a local fallback with selected ringtone, volume, repeat, vibration preference, and favorites. A host application should persist these fields to the authenticated user's existing TIKORA profile/preferences service and use local storage only as an offline preview fallback. Never introduce a second sign-in system.

## Native device adapter boundary

Android/iOS system ringtone assignment belongs in native host code. It must request the platform's supported permissions, explain the action, and require an explicit user confirmation. The web module only previews and selects catalog entries.

## Asset contract

Released assets are mono PCM 16-bit WAV at 22,050 Hz, with stable catalog IDs and CC0-1.0 license metadata. Do not mark an asset ready unless the file exists and passes the validator.
