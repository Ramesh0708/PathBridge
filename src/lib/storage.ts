import type { SavedApplication, StudentProfile } from '../types'

const PROFILE_KEY = 'pathbridge-profile'
const APPLICATIONS_KEY = 'pathbridge-applications'

export const emptyProfile: StudentProfile = {
  name: '', level: '', state: '', category: '', incomeRange: '', gender: '', interests: [], language: 'en', consented: false,
}

export function getProfile(): StudentProfile {
  try {
    return { ...emptyProfile, ...JSON.parse(localStorage.getItem(PROFILE_KEY) ?? '{}') }
  } catch { return emptyProfile }
}

export function saveProfile(profile: StudentProfile) {
  if (!profile.consented) { localStorage.removeItem(PROFILE_KEY); return }
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile))
}

export function clearStoredProfile() { localStorage.removeItem(PROFILE_KEY) }

export function getApplications(): SavedApplication[] {
  try { return JSON.parse(localStorage.getItem(APPLICATIONS_KEY) ?? '[]') } catch { return [] }
}

export function saveApplications(applications: SavedApplication[]) { localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(applications)) }

export function clearPathBridgeData() {
  localStorage.removeItem(PROFILE_KEY)
  localStorage.removeItem(APPLICATIONS_KEY)
}
