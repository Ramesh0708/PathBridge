import type { MatchResult, Opportunity, StudentProfile } from '../types'

const incomeUpperBounds: Record<string, number> = {
  'Below ₹1 lakh': 100000, '₹1–2.5 lakh': 250000, '₹2.5–5 lakh': 500000, 'Above ₹5 lakh': Infinity,
}

function dateValue(date: string | null) { return date ? new Date(date).getTime() : Number.MAX_SAFE_INTEGER }

export function findMatches(profile: StudentProfile, opportunities: Opportunity[]): MatchResult[] {
  return opportunities.map((opportunity) => {
    const qualifies: string[] = []
    const nextSteps: string[] = []
    const rule = opportunity.eligibility

    if (rule.levels === 'ALL') qualifies.push('Open to students at different study levels')
    else if (!profile.level) nextSteps.push('Add your class or year to check this requirement')
    else if (rule.levels.includes(profile.level)) qualifies.push(`Your ${profile.level} level is listed`)
    else nextSteps.push('Check the official page to see whether your study level can apply')

    if (rule.states === 'ALL') qualifies.push('Available across India')
    else if (!profile.state) nextSteps.push('Add your state to check location eligibility')
    else if (rule.states.some((state) => state.toLowerCase() === profile.state.toLowerCase())) qualifies.push(`Available in ${profile.state}`)
    else nextSteps.push('Check the official page for state-specific availability')

    if (rule.categories === 'ALL') qualifies.push('No category requirement is listed here')
    else if (!profile.category || profile.category === 'Prefer not to say') nextSteps.push('Add your category only if you want to check this requirement')
    else if (rule.categories.includes(profile.category)) qualifies.push(`Your ${profile.category} category is listed`)
    else nextSteps.push('Review the category requirement on the official page')

    if (opportunity.id === 'pm-yasasvi') nextSteps.push('If you are EBC or DNT, check the official scheme page; this profile uses a simplified category list')

    if (rule.gender === 'ALL') qualifies.push('Open regardless of gender')
    else if (!profile.gender || profile.gender === 'Prefer not to say') nextSteps.push('Add your gender only if you want to check this requirement')
    else if (rule.gender === profile.gender) qualifies.push(`Open to ${profile.gender} applicants`)
    else nextSteps.push('Review the gender eligibility on the official page')

    if (rule.maxIncome === null) qualifies.push('Income limit is not stored here—confirm on the official page')
    else if (!profile.incomeRange || profile.incomeRange === 'Prefer not to say') nextSteps.push('Add an income range only if you want to check this requirement')
    else if (incomeUpperBounds[profile.incomeRange] <= rule.maxIncome) qualifies.push('Your selected income range appears within the listed limit')
    else nextSteps.push('Check the income rule and exceptions on the official page')

    if (rule.interests.length === 0) qualifies.push('No particular interest area is required')
    else if (profile.interests.some((interest) => rule.interests.includes(interest))) qualifies.push('Matches one of your interests')
    else nextSteps.push(`Explore it if ${rule.interests.join(', ')} interests you`)

    return { opportunity, qualifies: [...new Set(qualifies)], nextSteps: [...new Set(nextSteps)] }
  }).sort((a, b) => {
    const deadlineDifference = dateValue(a.opportunity.deadline) - dateValue(b.opportunity.deadline)
    if (deadlineDifference !== 0) return deadlineDifference
    if (a.nextSteps.length !== b.nextSteps.length) return a.nextSteps.length - b.nextSteps.length
    return b.qualifies.length - a.qualifies.length
  })
}

export function deadlineLabel(deadline: string | null) {
  if (!deadline) return 'No date provided'
  const parsed = new Date(deadline)
  if (Number.isNaN(parsed.getTime())) return 'No date provided'
  const calendarDate = parsed.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
  const days = Math.ceil((new Date(deadline).getTime() - Date.now()) / 86400000)
  if (days < 0) return `Deadline: ${calendarDate} (passed)`
  if (days === 0) return `Deadline: ${calendarDate} (today)`
  return `Deadline: ${calendarDate} (${days} days left)`
}
