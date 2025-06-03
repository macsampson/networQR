import React, { useState, useEffect } from "react"
import { View, StyleSheet, StatusBar } from "react-native"
import { OnboardingScreen } from "./components/OnboardingScreen"
import { QRDisplayScreen } from "./components/QRDisplayScreen"
import { StorageService } from "./utils/storage"
import { UserProfile } from "./types"

export default function App() {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadUserProfile()
  }, [])

  const loadUserProfile = async () => {
    try {
      const profile = await StorageService.getUserProfile()
      setUserProfile(profile)
    } catch (error) {
      console.error("Error loading user profile:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSetupComplete = (profile: UserProfile) => {
    setUserProfile(profile)
  }

  const handleReset = () => {
    setUserProfile(null)
  }

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor="#f8f9fa"
        />
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#f8f9fa"
      />
      {userProfile ? (
        <QRDisplayScreen
          userProfile={userProfile}
          onReset={handleReset}
        />
      ) : (
        <OnboardingScreen onSetupComplete={handleSetupComplete} />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
})
