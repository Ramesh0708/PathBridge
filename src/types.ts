export type EducationLevel = 'Class 9' | 'Class 10' | 'Class 11' | 'Class 12' | 'UG Year 1' | 'UG Year 2' | 'UG Year 3' | 'UG Year 4' | 'PG'
export type Category = 'General' | 'OBC' | 'SC' | 'ST' | 'EWS' | 'Prefer not to say'
export type Gender = 'Female' | 'Male' | 'Other' | 'Prefer not to say'
export type Interest = 'Engineering' | 'Medical' | 'Arts' | 'Commerce' | 'Coding' | 'Research' | 'Sports'
export type Language = 'en' | 'hi' | 'mr'
export type IncomeRange = 'Below ₹1 lakh' | '₹1–2.5 lakh' | '₹2.5–5 lakh' | 'Above ₹5 lakh' | 'Prefer not to say'

export interface StudentProfile {
  name: string
  level: EducationLevel | ''
  state: string
  category: Category | ''
  incomeRange: IncomeRange | ''
  gender: Gender | ''
  interests: Interest[]
  language: Language
  consented: boolean
}

export interface Opportunity {
  id: string
  title: string
  provider: string
  type: 'Scholarship' | 'Internship' | 'Competition' | 'Program'
  officialUrl: string
  eligibility: {
    levels: EducationLevel[] | 'ALL'
    states: string[] | 'ALL'
    categories: Category[] | 'ALL'
    maxIncome: number | null
    gender: Gender | 'ALL'
    interests: Interest[]
  }
  benefits: string
  documents: string[]
  deadline: string | null
  lastVerified: string
  fallbackSummary: Record<Language, string>
}

export type ApplicationStatus = 'Saved' | 'Preparing' | 'Applied'

export interface SavedApplication {
  opportunityId: string
  status: ApplicationStatus
  completedDocuments: string[]
  savedAt: string
}

export interface MatchResult {
  opportunity: Opportunity
  qualifies: string[]
  nextSteps: string[]
}
