type Language = 'en' | 'hi' | 'mr'

export default async (request: Request) => {
  if (request.method !== 'POST') return Response.json({ error: 'Method not allowed' }, { status: 405 })
  const apiKey = Netlify.env.get('GEMINI_API_KEY') ?? process.env.GEMINI_API_KEY
  if (!apiKey) return Response.json({ error: 'Explanation service is not configured' }, { status: 503 })
  try {
    const { opportunity, language } = await request.json() as { opportunity?: { title?: string; provider?: string; benefits?: string; documents?: string[]; officialUrl?: string }; language?: Language }
    if (!opportunity?.title) return Response.json({ error: 'Opportunity is required' }, { status: 400 })
    const languageName = language === 'hi' ? 'Hindi' : language === 'mr' ? 'Marathi' : 'English'
    const prompt = `You explain opportunity information for Indian students in simple ${languageName}. Do not decide eligibility, do not invent dates, money amounts, income limits, or rules. Use only the supplied data. Give four short labelled parts: who it may be for, what it offers, documents to prepare, and how to apply. End by saying to verify on the official page. Opportunity: ${JSON.stringify(opportunity)}`
    const models = ['gemini-flash-lite-latest', 'gemini-2.5-flash-lite', 'gemini-flash-latest']
    const started = Date.now()
    for (const model of models) {
      if (Date.now() - started > 19000) break
      const controller = new AbortController()
      const timer = setTimeout(() => controller.abort(), Math.max(1000, 19000 - (Date.now() - started)))
      try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: controller.signal, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.2, maxOutputTokens: 450 } }) })
        if (!response.ok) { console.error('Gemini request failed', model, response.status, await response.text()); if (response.status === 503 || response.status === 429) continue; throw new Error('Gemini request failed') }
        const data = await response.json() as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> }
        const summary = data.candidates?.[0]?.content?.parts?.map((part) => part.text ?? '').join('').trim()
        if (summary) return Response.json({ summary })
      } finally { clearTimeout(timer) }
    }
    throw new Error('Gemini returned no summary')
  } catch {
    return Response.json({ error: 'Could not generate explanation' }, { status: 502 })
  }
}
