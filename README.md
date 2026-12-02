# Hassan Abid — Portfolio

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Motion · Python (FastAPI) backend

## Run the website
```bash
npm install
npm run dev          # http://localhost:3000
```

## Run the Python backend (contact form)
```bash
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1          # Windows PowerShell   (macOS/Linux: source .venv/bin/activate)
pip install -r requirements.txt
copy .env.example .env              # (macOS/Linux: cp .env.example .env) then edit API_KEY
uvicorn main:app --reload --port 8000
```
Then in the project root: copy `.env.example` to `.env.local` and set the same key.
Without the backend the site still works; the form shows a friendly error with your email link.
Messages are saved to `backend/messages.jsonl`; add SMTP settings in `backend/.env` to also get them by email.

## Where things live
| You want to change | Edit |
|---|---|
| Skills, services, experience, education, About, projects, social links | `lib/data.ts` |
| Accent colour (whole site) | `--color-lens` in `app/globals.css` |
| Photo | replace `public/hassan.jpg` |
| CV download | put your PDF at `public/Hassan-Mehsud-Front-End-Developer-Resume.pdf` |
| Background animation | `components/BackgroundPaths.tsx` |

## Before you publish — fix these placeholders (copied verbatim from your original)
- Experience: "Senior Frontend Architect @ abc corp" and "Full Stack Engineer @ Google Inc."
- Education: "Bachelor of Computer Science @ University Name"
- Projects 4–6 share one placeholder title/description; `/frontend` and `/fullstack` items have no demo links yet.

## Deploy
Frontend → Vercel. Backend → Render / Railway / Fly (`uvicorn main:app --host 0.0.0.0 --port $PORT`).
Set `PYTHON_API_URL` + `PYTHON_API_KEY` on Vercel, and `API_KEY` + `ALLOWED_ORIGINS` on the backend.
