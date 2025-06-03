import { NativeModules, Platform } from "react-native"

export function updateWidgetLinkedinProfile(url: string) {
  if (Platform.OS === "android" && NativeModules.NetworQRBridge) {
    NativeModules.NetworQRBridge.setNetworQRProfile(url, "", "")
  }
}
