# NetworQR

React Native app for displaying your LinkedIn QR code with Android home screen widget support.

## Features

- LinkedIn QR code generation and display
- Android home screen widget with QR code
- Built-in QR scanner
- Deep linking to LinkedIn profiles

## Tech Stack

- React Native 0.79.2 with Expo ~53.0.9
- TypeScript 5.8.3
- Native Android widget (Java/Kotlin) with ZXing for QR generation
- expo-secure-store, React Navigation v7, ML Kit for QR scanning

## Setup

```bash
npm install
npx expo start
npx expo run:android
```

## Usage

1. Enter your LinkedIn profile URL
2. Add widget to home screen (long-press → Widgets → NetworQR)
3. Widget buttons: tap to open app, "Profile" to view LinkedIn, "Scan" for QR scanner

## Architecture

Hybrid React Native + Native Android:
- **React Native**: App UI, navigation, profile management
- **Native Android**: Widget with ZXing QR generation, ML Kit scanner
- **Bridge**: `NativeModules.NetworQRBridge` syncs data between layers

Key files:
- `components/`: React Native screens
- `utils/widgetService.ts`: Bridge to Android widget
- `android/app/src/main/java/com/networqr/widget/NetworQRWidgetProvider.java`: Widget implementation

## Building

```bash
npm install -g eas-cli
eas build --profile production --platform android
```

## Troubleshooting

**Widget shows "Profile not set"**: Open app and complete onboarding first

**QR Scanner not working**: Grant camera permissions in Android settings

**Reset app data**: `adb shell pm clear com.networqr.widget`
