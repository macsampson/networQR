import { NativeModules, Platform } from "react-native"

export function updateWidgetLinkedinUrl(url: string) {
  if (Platform.OS === "android" && NativeModules.LinkedinQRBridge) {
    NativeModules.LinkedinQRBridge.setLinkedinUrl(url)
  }
}
