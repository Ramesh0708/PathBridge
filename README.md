# PathBridge

PathBridge helps students discover scholarships, internships, competitions and programs, understand them in plain language, and track their next steps without creating an account.

## Run locally

```powershell
npm install
npm run dev
```

For the Gemini explainer locally, copy `.env.example` to `.env` and add a Gemini API key. Never put that key in frontend code or commit `.env`.

## Data checks before judging

The 15 entries deliberately leave deadlines and income limits as `null` unless a current official notice should be checked. Before presenting, manually verify each live deadline, monetary benefit, exact income limit, course/institution condition and document list on the linked official source.

## Deploy

Netlify reads `netlify.toml`. Set `GEMINI_API_KEY` in Netlify environment variables, then deploy from the linked GitHub repository.
