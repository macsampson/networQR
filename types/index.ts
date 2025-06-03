export type UserProfile = {
  linkedinUrl: string // ex: https://linkedin.com/in/username
  qrImageUri: string // local URI to generated QR image (optional)
}

export type AppState = {
  userProfile: UserProfile | null
  isSetupComplete: boolean
}
