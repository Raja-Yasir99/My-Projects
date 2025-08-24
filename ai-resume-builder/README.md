# AI Resume Builder — Big Tech Focus

Tailors your resume to specific big-tech job descriptions using OpenAI.

## Quickstart

1. Install dependencies:
```bash
cd /workspace/ai-resume-builder
npm install
```
2. Configure environment:
```bash
cp .env.local.example .env.local
# add your OPENAI_API_KEY
```
3. Run dev server:
```bash
npm run dev
```
Open http://localhost:3000

## Notes
- API: `POST /api/tailor` with `{ jobDescription, rawResume, targetCompany? }`
- Uses model `gpt-4o-mini` by default; adjust in `src/app/api/tailor/route.ts`.
- Prompt rubrics for Google/Amazon/Meta/Apple/Microsoft live in `src/lib/prompts.ts`.