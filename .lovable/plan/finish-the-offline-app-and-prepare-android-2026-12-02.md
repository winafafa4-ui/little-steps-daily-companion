# Finish the offline app and prepare Android

## Scope
- Resolve the current preview errors and finish the remaining screens in the existing offline-first app.
- Prepare a Capacitor Android project that can be opened in Android Studio and built as a Google Play Android App Bundle.
- Keep user data on-device; do not add cloud services, paid features, or notifications that are not configured.

## Build and verification
- Correct outstanding type errors and check that all routes, navigation, page metadata, and key local workflows work.
- Add Capacitor configuration and Android project setup, plus clear build/sync instructions; verify what this environment can actually build.
- Leave signing, Play Console upload, store listing, and release submission for the account owner.

## Technical details
- Keep TanStack Start for the web app and produce a dedicated static client build for the native WebView; Capacitor points to that output.
- Keep package identity configurable and use a temporary stable identifier unless the owner supplies an existing Google Play package ID.
