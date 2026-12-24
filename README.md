# PathBridge

PathBridge helps students discover scholarships, internships, competitions and programs, understand them in plain language, and track their next steps without creating an account.

## Privacy

Data stays on the device; students can choose to share anonymous progress totals with their placement cell or NGO mentor via the share sheet or email. A placement/NGO dashboard is future scope.

## Run locally

```powershell
npm install
npm run dev
```

For the Gemini explainer locally, copy `.env.example` to `.env` and add a Gemini API key. Never put that key in frontend code or commit `.env`.

## Data checks before judging

The 15 entries deliberately leave deadlines and income limits as `null` unless a current official notice should be checked. Before presenting, manually verify each live deadline, monetary benefit, exact income limit, course/institution condition and document list on the linked official source.

## Deploy

Netlify reads `netlify.toml`. Set `GEMINI_API_KEY` in Netlify environment variables, deploy, and use `netlify dev` locally to test the live AI explainer. The key is server-side only; the app uses its stored fallback summary if Gemini is unavailable.

The app uses stable scheme pages where they are available. Where an official deep link is uncertain, it keeps the relevant official portal and labels fields as “Check official site”.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
