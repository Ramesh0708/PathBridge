export const AMAZON_TRACKING_ID = 'pathbridgein-21'

export type StudentEssential = {
  id: string
  asin: string
  category: string
  title: string
  whyItFits: string
  rating: number
}

export const studentEssentials: StudentEssential[] = [
  {
    id: 'study-lamp',
    asin: 'B0D8Q3Z8QL',
    category: 'Study lamp',
    title: 'WEIRD WOLF Study Lamp for Students, Rechargeable LED Desk Lamp, 3 Colour Modes',
    whyItFits: 'A rechargeable desk lamp for late-night reading and exam prep.',
    rating: 4.3,
  },
  {
    id: 'laptop-backpack',
    asin: 'B0FQJ5MK3L',
    category: 'Laptop backpack',
    title: 'Safari Forge 34L Laptop Backpack with Raincover',
    whyItFits: 'A student laptop backpack with a rain cover for college commutes.',
    rating: 4.4,
  },
  {
    id: 'headphones',
    asin: 'B071Z8M4KX',
    category: 'Headphones',
    title: 'boAt BassHeads 100 in-Ear Wired Earphones with Mic',
    whyItFits: 'Budget wired earphones with a mic for online classes and revision.',
    rating: 4.1,
  },
  {
    id: 'aptitude-book',
    asin: 'B0D6VFV3ZP',
    category: 'Aptitude prep',
    title: 'Quantitative Aptitude by Dr. R.S. Aggarwal (Revised Edition 2027), Paperback',
    whyItFits: 'A standard aptitude book for placement tests and government exams.',
    rating: 4.4,
  },
]

export function amazonProductUrl(asin: string) {
  return `https://www.amazon.in/dp/${asin}?tag=${AMAZON_TRACKING_ID}`
}
