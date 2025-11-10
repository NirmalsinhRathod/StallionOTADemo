### Stallion Demo (React Native OTA Updates)

A minimal React Native app demonstrating zero‑downtime over‑the‑air (OTA) updates using `react-native-stallion`. It ships with a simple login UI and a reusable update modal that:
- Detects when a new bundle is available
- Shows release notes
- Prompts for an app restart only when required

![Stallion Demo](./stallion_demo.gif)

---

### Tech
- **React Native**: 0.82.x
- **React**: 19.x
- **OTA**: `react-native-stallion` (pre‑wired)
- Node >= 20

---

### Quick Start

1) Install dependencies
```bash
npm install
```

2) iOS pods (first time or after native deps change)
```bash
bundle install
bundle exec pod install --project-directory=ios
```

3) Start the Metro bundler
```bash
npm start
```

4) Run the app
```bash
# Android
npm run android

# iOS (simulator)
npm run ios
```

---

### How OTA with Stallion Works (in this app)
- The root component is exported via `withStallion` in `App.tsx`, which enables runtime update checks.
- The `StallionUpdateModal` subscribes to `useStallionUpdate()` and:
  - Shows “Update available” and optional release notes when a new bundle is detected
  - Shows “Restart App” when a restart is required to apply the update

Relevant lines:
- `App.tsx`: wraps the app with `withStallion`
- `src/components/StallionUpdateModal.tsx`: UI/logic for update availability and restart

---

### Integrate Stallion OTA into Your App (step‑by‑step)

1) Install the dependency
```bash
npm install react-native-stallion
```

2) Wrap your root export with `withStallion`
```tsx
// App.tsx
import React from 'react';
import { withStallion } from 'react-native-stallion';
// ...your app code...

function App() {
  return (/* your root JSX */);
}

export default withStallion(App);
```

3) Add an update UI (you can copy or reuse the modal from this repo)
```tsx
// Somewhere near your root (e.g., inside App)
import { StallionUpdateModal } from './src/components/StallionUpdateModal';

export function Root() {
  return (
    <>
      {/* ...your screens... */}
      <StallionUpdateModal />
    </>
  );
}
```

4) Configure publish scripts (update the upload path and notes)
```json
// package.json (example)
{
  "scripts": {
    "push-ios": "stallion publish-bundle --upload-path=<org>/<app>/<bundle> --platform=ios --release-note=\"<notes>\"",
    "push-android": "stallion publish-bundle --upload-path=<org>/<app>/<bundle> --platform=android --release-note=\"<notes>\""
  }
}
```
Replace `<org>/<app>/<bundle>` with your Stallion path and `<notes>` with your release notes.

5) Publish bundles
```bash
npm run push-android
npm run push-ios
```
After publishing, clients will fetch the new bundle on next startup or per your Stallion rollout strategy. If a restart is needed, the modal will prompt the user.

6) iOS setup notes
- Make sure CocoaPods are installed via `bundle install`.
- Run `bundle exec pod install --project-directory=ios` whenever you change native dependencies.
- Build in Xcode at least once if you hit simulator issues.

7) Android setup notes
- Ensure an emulator or device is connected (`adb devices` should list one).
- If Gradle caches cause issues, try `cd android && ./gradlew clean`.

---

### Project Scripts
```bash
npm start          # Start Metro
npm run android    # Run on Android
npm run ios        # Run on iOS simulator
npm run push-android  # Publish OTA bundle to Android channel
npm run push-ios      # Publish OTA bundle to iOS channel
```

---

### Project Structure (relevant files)
- `App.tsx`: App entry, exported with `withStallion`
- `src/components/StallionUpdateModal.tsx`: Update detection + restart UI
- `src/components/LoginForm.tsx`: Demo login UI
- `ios/Podfile`, `Gemfile`: iOS dependency management
- `android/`: Android project

---

### Troubleshooting
- Metro not picking changes: stop all terminals and `npm start -- --reset-cache`.
- iOS pods errors: `bundle exec pod deintegrate && bundle exec pod install`.
- Android build fails: `cd android && ./gradlew clean && cd ..`.
- No devices: ensure an emulator is running (Android Studio) or Xcode simulator is booted.
