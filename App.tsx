import React, { useState, useEffect } from "react"
import { View, StyleSheet, StatusBar } from "react-native"
import { OnboardingScreen } from "./components/OnboardingScreen"
import { QRDisplayScreen } from "./components/QRDisplayScreen"
import { StorageService } from "./utils/storage"
import { UserProfile } from "./types"
import QRScannerScreen from "./components/QRScannerScreen"
import { NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"

const Stack = createNativeStackNavigator()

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
    <NavigationContainer>
      <Stack.Navigator>
        {userProfile ? (
          <Stack.Screen
            name="Main"
            options={{ headerShown: false }}
          >
            {() => (
              <QRDisplayScreen
                userProfile={userProfile}
                onReset={handleReset}
              />
            )}
          </Stack.Screen>
        ) : (
          <Stack.Screen
            name="Onboarding"
            options={{ headerShown: false }}
          >
            {() => <OnboardingScreen onSetupComplete={handleSetupComplete} />}
          </Stack.Screen>
        )}
        <Stack.Screen
          name="QRScanner"
          component={QRScannerScreen}
          options={{ title: "Scan QR Code" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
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
