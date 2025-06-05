import React, { useState, useRef } from "react"
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Share,
  ScrollView,
  Dimensions,
} from "react-native"
import QRCode from "react-native-qrcode-svg"
import { Ionicons } from "@expo/vector-icons"
import { LinkedInService } from "../utils/linkedin"
import { StorageService } from "../utils/storage"
import { UserProfile } from "../types"
import { useNavigation } from "@react-navigation/native"
import type { NativeStackNavigationProp } from "@react-navigation/native-stack"

interface QRDisplayScreenProps {
  userProfile: UserProfile
  onReset: () => void
}

// Define the navigation stack type
type RootStackParamList = {
  Main: undefined
  Onboarding: undefined
  QRScanner: undefined
}

export const QRDisplayScreen: React.FC<QRDisplayScreenProps> = ({
  userProfile,
  onReset,
}) => {
  const [isGeneratingWidget, setIsGeneratingWidget] = useState(false)
  const qrRef = useRef<any>(null)
  const { width } = Dimensions.get("window")
  const qrSize = Math.min(width - 80, 280)
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>()

  const handleOpenLinkedIn = async () => {
    await LinkedInService.openLinkedInProfile(userProfile.linkedinUrl)
  }

  const handleShareQR = async () => {
    try {
      await Share.share({
        message: `Check out my LinkedIn profile: ${userProfile.linkedinUrl}`,
        title: "My LinkedIn Profile",
      })
    } catch (error) {
      console.error("Error sharing:", error)
    }
  }

  const handleAddToHomeScreen = async () => {
    setIsGeneratingWidget(true)

    try {
      // For now, show instructions since Android widget requires native implementation
      Alert.alert(
        "Add to Home Screen",
        "To add the NetworQR widget to your home screen:\n\n" +
          "1. Long press on your home screen\n" +
          '2. Tap "Widgets"\n' +
          '3. Find "NetworQR" widget\n' +
          "4. Drag it to your home screen\n\n",
        [{ text: "Got it" }]
      )
    } catch (error) {
      Alert.alert("Error", "Failed to create widget. Please try again.")
      console.error("Widget error:", error)
    } finally {
      setIsGeneratingWidget(false)
    }
  }

  const handleReset = () => {
    Alert.alert(
      "Reset Profile",
      "Are you sure you want to reset your LinkedIn profile? This will clear all saved data.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: async () => {
            try {
              await StorageService.clearUserData()
              onReset()
            } catch (error) {
              Alert.alert("Error", "Failed to reset profile. Please try again.")
            }
          },
        },
      ]
    )
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Your NetworQR Code</Text>
      </View>

      <View style={styles.qrContainer}>
        <View style={styles.qrWrapper}>
          <QRCode
            value={userProfile.linkedinUrl}
            size={qrSize}
            color="#000"
            backgroundColor="#fff"
          />
        </View>
        <Text style={styles.scanText}>Scan to view LinkedIn profile</Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={handleOpenLinkedIn}
        >
          <Ionicons
            name="open-outline"
            size={20}
            color="#fff"
          />
          <Text style={styles.primaryButtonText}>Open LinkedIn</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.secondaryButton,
            isGeneratingWidget && styles.buttonDisabled,
          ]}
          onPress={handleAddToHomeScreen}
          disabled={isGeneratingWidget}
        >
          <Ionicons
            name="phone-portrait-outline"
            size={20}
            color="#0077B5"
          />
          <Text style={styles.secondaryButtonText}>
            {isGeneratingWidget ? "Processing..." : "Add Widget Instructions"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={handleShareQR}
        >
          <Ionicons
            name="share-outline"
            size={20}
            color="#0077B5"
          />
          <Text style={styles.secondaryButtonText}>Share Profile</Text>
        </TouchableOpacity>

        {/* <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => navigation.navigate("QRScanner")}
        >
          <Ionicons
            name="qr-code-outline"
            size={20}
            color="#0077B5"
          />
          <Text style={styles.secondaryButtonText}>Scan QR</Text>
        </TouchableOpacity> */}

        <TouchableOpacity
          style={styles.resetButton}
          onPress={handleReset}
        >
          <Ionicons
            name="refresh-outline"
            size={20}
            color="#ff6b6b"
          />
          <Text style={styles.resetButtonText}>Reset Profile</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.info}>
        <Text style={styles.infoTitle}>About Widgets</Text>
        <Text style={styles.infoText}>
          Adding this QR code as a home screen widget allows quick access to
          your LinkedIn profile. Anyone can scan the QR code to visit your
          profile instantly.
        </Text>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  content: {
    padding: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
  },
  qrContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  qrWrapper: {
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  scanText: {
    fontSize: 14,
    color: "#666",
    marginTop: 15,
    textAlign: "center",
  },
  actions: {
    gap: 12,
    marginBottom: 30,
  },
  primaryButton: {
    backgroundColor: "#0077B5",
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  secondaryButton: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: "#0077B5",
  },
  secondaryButtonText: {
    color: "#0077B5",
    fontSize: 16,
    fontWeight: "600",
  },
  resetButton: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: "#ff6b6b",
  },
  resetButtonText: {
    color: "#ff6b6b",
    fontSize: 16,
    fontWeight: "600",
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  info: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
})
