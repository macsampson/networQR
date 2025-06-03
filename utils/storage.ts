import * as SecureStore from "expo-secure-store"
import { UserProfile } from "../types"

const STORAGE_KEYS = {
  USER_PROFILE: "user_profile",
  SETUP_COMPLETE: "setup_complete",
}

export class StorageService {
  static async saveUserProfile(profile: UserProfile): Promise<void> {
    try {
      await SecureStore.setItemAsync(
        STORAGE_KEYS.USER_PROFILE,
        JSON.stringify(profile)
      )
      await SecureStore.setItemAsync(STORAGE_KEYS.SETUP_COMPLETE, "true")
    } catch (error) {
      console.error("Error saving user profile:", error)
      throw error
    }
  }

  static async getUserProfile(): Promise<UserProfile | null> {
    try {
      const profileData = await SecureStore.getItemAsync(
        STORAGE_KEYS.USER_PROFILE
      )
      return profileData ? JSON.parse(profileData) : null
    } catch (error) {
      console.error("Error getting user profile:", error)
      return null
    }
  }

  static async isSetupComplete(): Promise<boolean> {
    try {
      const setupComplete = await SecureStore.getItemAsync(
        STORAGE_KEYS.SETUP_COMPLETE
      )
      return setupComplete === "true"
    } catch (error) {
      console.error("Error checking setup status:", error)
      return false
    }
  }

  static async clearUserData(): Promise<void> {
    try {
      await SecureStore.deleteItemAsync(STORAGE_KEYS.USER_PROFILE)
      await SecureStore.deleteItemAsync(STORAGE_KEYS.SETUP_COMPLETE)
    } catch (error) {
      console.error("Error clearing user data:", error)
      throw error
    }
  }
}
