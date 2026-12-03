# Android Studio and Google Play

## Project identity

- App name: **Discipline Habit Builder**
- Initial Android package ID: `com.littlesteps.disciplinehabitbuilder`
- Capacitor version: 9 (Android target API 37)

The package ID is a new choice because there was no existing Play Console ID. Google Play must confirm that it is available before the first release. Once the first app bundle is uploaded, the package ID cannot be changed.

## Build and open in Android Studio

Requirements: Node.js 24 or newer (required by Capacitor 9), Bun (or equivalent package install), and Android Studio with the Android SDK required by Capacitor 9.

1. Install project packages: `bun install`
2. Build the bundled offline app and copy it to Android: `bun run android:sync`
3. Open the Android project: `bun run android:open`

The generated native project is in `android/`. It can also be opened directly in Android Studio with **Open**. After web app changes, run `bun run android:sync` again before testing or releasing.

## Create a Play Store bundle

In Android Studio, choose **Build → Generate Signed Bundle / APK → Android App Bundle**, then create or select an upload key. Keep the keystore and its passwords in a secure backup outside this repository; losing the key can prevent future updates. Upload the resulting `.aab` through the Google Play Console using the same package ID.

Google Play currently requires new apps and updates to target Android 16 (API 36) or higher; this Capacitor 9 project targets API 37. Store listing artwork, screenshots, age/content declarations, Data safety answers, account verification, and review submission must be completed by the Play Console account owner. This project cannot submit or publish on the owner's behalf.

## Data and privacy

Habits, notes, goals, settings, and progress remain on the device in local storage. The app does not use a cloud account or collect data through an app service. Reminder times are preferences only; native notification permissions and delivery are not configured. Do not describe reminders as active notifications in the store listing.