import React, { useEffect } from "react"
import { View, Text, Platform, Alert } from "react-native"
import * as IntentLauncher from "expo-intent-launcher"

export default function QRScannerScreen({ navigation }: any) {
  useEffect(() => {
    if (Platform.OS === "android") {
      // Try to launch a generic QR scanner intent
      try {
        IntentLauncher.startActivityAsync(
          "com.google.zxing.client.android.SCAN",
          {
            // No extras needed for default QR scan
          }
        )
        navigation.goBack()
      } catch (e) {
        Alert.alert(
          "No QR Scanner Found",
          "No compatible QR scanner app found. Please install a QR scanner from the Play Store.",
          [{ text: "OK", onPress: () => navigation.goBack() }]
        )
      }
    }
  }, [])

  if (Platform.OS === "ios") {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>
          QR scanning is only supported on Android with a compatible QR scanner
          app installed.
        </Text>
      </View>
    )
  }

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Launching QR scanner...</Text>
    </View>
  )
}
