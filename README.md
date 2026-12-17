# CETVERSE

A responsive Next.js starter for an MHT-CET engineering college cutoff explorer.

## Run locally
1. Install Node.js 20.9 or newer.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open http://localhost:3000.

## Deploy with GitHub + Vercel
1. Create a GitHub repository named `cetverse`.
2. Upload the contents of this project to the repository root (the `app` folder must be at the root).
3. In Vercel, choose **Add New → Project** and import the `cetverse` GitHub repository.
4. Keep the framework preset as Next.js and click Deploy.

## Current prototype limitations
- The dashboard and navigation are interactive.
- Predictor inputs validate percentile range, but do not return college matches yet.
- No PDF is uploaded to a server by this prototype.
- No authentication, database, or admin functionality is enabled yet.
- Do not add real admin credentials or secrets to frontend code.

## ChatGPT assistant
The CETVERSE AI assistant is available from the floating button in the interface.

1. Create an API key in OpenAI.
2. Add `OPENAI_API_KEY` to `.env.local` for local development or to the Vercel environment variables.
3. Optionally set `OPENAI_MODEL`; it defaults to `gpt-4o-mini`.
4. Restart or redeploy the app.

The API key is only used by the server-side `/api/chat` route and is never sent to the browser.

## Data source plan
The uploaded 2026–27 CAP Round I PDF should be processed into validated, structured cutoff records before predictions are enabled. Add 2025–26 and 2024–25 official PDFs for a three-year comparison. Preserve round, seat type, category, gender, Home University/Other University, course code and official percentile fields.
