import * as Linking from "expo-linking"

export class LinkedInService {
  /**
   * Validates if a given URL is a valid LinkedIn profile URL
   */
  static validateLinkedInUrl(url: string): boolean {
    try {
      const linkedInRegex =
        /^https:\/\/(www\.)?linkedin\.com\/in\/[a-zA-Z0-9\-_]+\/?$/
      return linkedInRegex.test(url.trim())
    } catch (error) {
      return false
    }
  }

  /**
   * Normalizes LinkedIn URL by ensuring it starts with https and ends without trailing slash
   */
  static normalizeLinkedInUrl(url: string): string {
    let normalizedUrl = url.trim()

    // Add https if missing
    if (!normalizedUrl.startsWith("http")) {
      normalizedUrl = `https://${normalizedUrl}`
    }

    // Ensure it's using linkedin.com
    normalizedUrl = normalizedUrl.replace("www.linkedin.com", "linkedin.com")

    // Remove trailing slash
    if (normalizedUrl.endsWith("/")) {
      normalizedUrl = normalizedUrl.slice(0, -1)
    }

    return normalizedUrl
  }

  /**
   * Opens LinkedIn profile URL in browser or LinkedIn app
   */
  static async openLinkedInProfile(url: string): Promise<void> {
    try {
      // Extract username from the LinkedIn URL
      const username = LinkedInService.extractUsername(url)
      if (username) {
        const appUrl = `linkedin://in/${username}`
        const canOpenApp = await Linking.canOpenURL(appUrl)
        if (canOpenApp) {
          await Linking.openURL(appUrl)
          return
        }
      }
      // Fallback to web URL
      const canOpenWeb = await Linking.canOpenURL(url)
      if (canOpenWeb) {
        await Linking.openURL(url)
      } else {
        // Fallback to LinkedIn homepage
        await Linking.openURL(`https://linkedin.com`)
      }
    } catch (error) {
      console.error("Error opening LinkedIn profile:", error)
    }
  }

  /**
   * Extracts username from LinkedIn URL
   */
  static extractUsername(url: string): string {
    try {
      const match = url.match(/linkedin\.com\/in\/([a-zA-Z0-9\-_]+)/)
      return match ? match[1] : ""
    } catch (error) {
      return ""
    }
  }
}
