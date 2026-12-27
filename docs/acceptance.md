# Ringtone acceptance

- Catalog supports preview, selection, favorites, volume, repeat, and reset.
- Every ringtone is original, loop-safe, normalized, and has duration/format/license metadata.
- Preview playback is user-initiated and can be stopped immediately.
- Exported audio is validated on target platforms; setting a device ringtone requires explicit OS support and user permission.
- Web browsers must not be represented as able to change the device ringtone directly.
- Catalog status changes from `planned` to `ready` only after actual asset files are committed and QA passes.
- TIKORA host integration uses existing account/session and platform adapters, never a second login.
