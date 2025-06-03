# LinkedIn QR Widget App

A React Native mobile app that generates and displays LinkedIn QR codes, with Android home screen widget functionality.

## 🚀 Features

- **LinkedIn Profile URL Input**: Simple onboarding to capture your LinkedIn profile URL
- **QR Code Generation**: Automatically generates a scannable QR code from your LinkedIn URL
- **Profile Management**: Persistent storage of your LinkedIn profile data
- **Deep Linking**: Tap to open LinkedIn profile in browser or LinkedIn app
- **Share Functionality**: Share your LinkedIn QR code with others
- **Android Widget Ready**: Prepared for Android home screen widget implementation

## 📱 Platform Support

- **Primary**: Android (React Native + Expo)
- **Secondary**: Web (via Expo)
- **Future**: iOS support (not in MVP)

## 🛠️ Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **QR Generation**: react-native-qrcode-svg
- **Storage**: expo-secure-store
- **Linking**: expo-linking
- **Icons**: @expo/vector-icons

## 🏗️ Installation & Setup

### Prerequisites

- Node.js (v18 or later)
- npm or yarn
- Expo CLI
- Android Studio (for Android development)
- Android device or emulator

### Installation

1. **Clone the repository**:

   ```bash
   git clone <repository-url>
   cd linkedin-qr
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Start the development server**:

   ```bash
   npx expo start
   ```

4. **Run on Android**:
   ```bash
   npx expo run:android
   ```

## 🎯 Usage

### First Time Setup

1. Launch the app
2. Enter your LinkedIn profile URL (e.g., `https://linkedin.com/in/username`)
3. Tap "Continue" to save your profile

### Main Features

- **View QR Code**: Your LinkedIn QR code is displayed prominently
- **Open LinkedIn**: Tap to open your LinkedIn profile
- **Share QR**: Share your QR code with others
- **Reset Profile**: Clear saved data and start over

## 🔧 Development

### Project Structure

```
├── components/
│   ├── OnboardingScreen.tsx    # Initial setup screen
│   └── QRDisplayScreen.tsx     # Main QR display screen
├── utils/
│   ├── storage.ts              # Persistent storage utilities
│   └── linkedin.ts             # LinkedIn URL validation & linking
├── types/
│   └── index.ts                # TypeScript type definitions
├── App.tsx                     # Main app component
└── app.json                    # Expo configuration
```

### Key Components

- **OnboardingScreen**: Handles LinkedIn URL input and validation
- **QRDisplayScreen**: Displays QR code and provides actions
- **StorageService**: Manages persistent data storage
- **LinkedInService**: Handles URL validation and deep linking

## 📦 Building for Production

### Android APK

```bash
npx expo build:android
```

### Android Bundle (AAB)

```bash
npx expo build:android --type app-bundle
```

## 🔮 Future Enhancements

### Android Widget Implementation

The app is prepared for Android widget functionality. To implement:

1. **Native Android Widget**: Create a native Android widget using Java/Kotlin
2. **Bridge Communication**: Set up communication between React Native and native widget
3. **Widget Provider**: Implement Android AppWidgetProvider
4. **Auto-Update**: Ensure widget updates when QR code changes

### Potential Libraries for Widget Implementation

- `react-native-android-widget` (if stable)
- Custom native module with Android Widget API
- Expo Development Build with custom native code

## 🚨 Known Limitations

- **Widget Functionality**: Currently shows instructions; requires native Android development
- **iOS Support**: Not implemented in MVP
- **Offline Mode**: Requires internet for LinkedIn deep linking

## 🐛 Troubleshooting

### Common Issues

1. **QR Code not displaying**: Check LinkedIn URL format
2. **Storage errors**: Clear app data and restart
3. **Deep linking issues**: Ensure LinkedIn app is installed or browser is available

### Debug Commands

```bash
# Clear Expo cache
npx expo start --clear

# Reset Metro bundler
npx expo start --reset-cache

# View logs
npx expo logs --type=device
```

## 📄 License

This project is intended for educational and portfolio purposes.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For issues and questions, please create an issue in the repository.

---

**Note**: This is an MVP implementation focused on core functionality. Android widget implementation requires additional native development work.
