import { amazonProductUrl, studentEssentials } from '../data/studentEssentials'
import type { Language } from '../types'

const copy: Record<Language, {
  kicker: string
  title: string
  lead: string
  checkPrice: string
  rating: string
  disclosure: string
}> = {
  en: {
    kicker: 'Campus kit',
    title: 'Student Essentials',
    lead: 'Four practical picks for study, commute, online classes and aptitude prep. Prices change often, so check the live listing on Amazon.in.',
    checkPrice: 'Check price on Amazon',
    rating: 'Amazon rating',
    disclosure: 'As an Amazon Associate I earn from qualifying purchases.',
  },
  hi: {
    kicker: 'कैंपस किट',
    title: 'Student Essentials',
    lead: 'पढ़ाई, आवागमन, ऑनलाइन कक्षा और एप्टीट्यूड तैयारी के लिए चार उपयोगी विकल्प। कीमतें बदलती रहती हैं, इसलिए Amazon.in पर लाइव सूची देखें।',
    checkPrice: 'Amazon पर कीमत देखें',
    rating: 'Amazon रेटिंग',
    disclosure: 'As an Amazon Associate I earn from qualifying purchases.',
  },
  mr: {
    kicker: 'कॅम्पस किट',
    title: 'Student Essentials',
    lead: 'अभ्यास, प्रवास, ऑनलाइन वर्ग आणि अ‍ॅप्टिट्यूड तयारीसाठी चार उपयुक्त पर्याय. किंमती बदलतात, म्हणून Amazon.in वरील थेट यादी तपासा.',
    checkPrice: 'Amazon वर किंमत तपासा',
    rating: 'Amazon रेटिंग',
    disclosure: 'As an Amazon Associate I earn from qualifying purchases.',
  },
}

export function StudentEssentials({ language }: { language: Language }) {
  const t = copy[language]
  return (
    <section className="student-essentials" aria-labelledby="student-essentials-title">
      <div className="screen-heading">
        <p className="section-kicker">{t.kicker}</p>
        <h2 id="student-essentials-title">{t.title}</h2>
        <p>{t.lead}</p>
      </div>
      <div className="essentials-grid">
        {studentEssentials.map((item, index) => (
          <article className="essential-card" key={item.asin}>
            <div className="essential-top">
              <span className="platform-mark">E{String(index + 1).padStart(2, '0')}</span>
              <p className="type-label">{item.category}</p>
            </div>
            <h3>{item.title}</h3>
            <p className="essential-why">{item.whyItFits}</p>
            <p className="essential-rating">{t.rating}: {item.rating.toFixed(1)}★</p>
            <a
              className="primary-button essential-cta"
              href={amazonProductUrl(item.asin)}
              target="_blank"
              rel="noopener noreferrer sponsored"
            >
              {t.checkPrice}
            </a>
          </article>
        ))}
      </div>
      <p className="affiliate-disclosure">{t.disclosure}</p>
    </section>
  )
}
