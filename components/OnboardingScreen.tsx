import React, { useState } from "react"
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { LinkedInService } from "../utils/linkedin"
import { StorageService } from "../utils/storage"
import { UserProfile } from "../types"
import { updateWidgetLinkedinProfile } from "../utils/widgetService"

interface OnboardingScreenProps {
  onSetupComplete: (profile: UserProfile) => void
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  onSetupComplete,
}) => {
  const [linkedinUrl, setLinkedinUrl] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSaveProfile = async () => {
    if (!linkedinUrl.trim()) {
      Alert.alert("Error", "Please enter your LinkedIn profile URL or username")
      return
    }

    let normalizedUrl = linkedinUrl.trim()
    // If input looks like a username (no slashes, no http), convert to full URL
    if (!normalizedUrl.startsWith("http") && !normalizedUrl.includes("/")) {
      normalizedUrl = `https://linkedin.com/in/${normalizedUrl}`
    }
    normalizedUrl = LinkedInService.normalizeLinkedInUrl(normalizedUrl)

    if (!LinkedInService.validateLinkedInUrl(normalizedUrl)) {
      Alert.alert(
        "Invalid Input",
        "Please enter a valid LinkedIn profile URL (e.g., https://linkedin.com/in/username) or just your LinkedIn username."
      )
      return
    }

    setIsLoading(true)

    try {
      const profile: UserProfile = {
        linkedinUrl: normalizedUrl,
        qrImageUri: "", // Will be generated later
      }

      await StorageService.saveUserProfile(profile)
      updateWidgetLinkedinProfile(profile.linkedinUrl)
      onSetupComplete(profile)
    } catch (error) {
      Alert.alert("Error", "Failed to save profile. Please try again.")
      console.error("Setup error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Ionicons
            name="qr-code-outline"
            size={80}
            color="#0077B5"
          />
          <Text style={styles.title}>NetworQR</Text>
          <Text style={styles.subtitle}>
            Generate your networking QR code and add it to your home screen
          </Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>LinkedIn Profile URL or Username</Text>
          <TextInput
            style={styles.input}
            placeholder="username or https://linkedin.com/in/username"
            value={linkedinUrl}
            onChangeText={setLinkedinUrl}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="default"
            editable={!isLoading}
          />

          <Text style={styles.helpText}>
            💡 Go to your LinkedIn profile, tap the "More" button, and select
            "Share profile" to copy your profile URL.
          </Text>

          <TouchableOpacity
            style={[styles.button, isLoading && styles.buttonDisabled]}
            onPress={handleSaveProfile}
            disabled={isLoading}
          >
            <Text style={styles.buttonText}>
              {isLoading ? "Setting up..." : "Continue"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginTop: 20,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginTop: 10,
    lineHeight: 22,
  },
  form: {
    width: "100%",
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    backgroundColor: "#fff",
    marginBottom: 12,
  },
  helpText: {
    fontSize: 14,
    color: "#666",
    marginBottom: 30,
    lineHeight: 20,
  },
  button: {
    backgroundColor: "#0077B5",
    borderRadius: 12,
    padding: 18,
    alignItems: "center",
  },
  buttonDisabled: {
    backgroundColor: "#ccc",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
})
