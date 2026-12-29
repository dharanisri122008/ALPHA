# Team Alpha – Development Rules

## Stack
- Next.js
- TypeScript
- Tailwind CSS
- Supabase

## Folder ownership
- `app/auth/` – Varshini
- `app/student/` – Fahima
- `app/teacher/` – Dharani
- `app/admin/` – Varshini
- `games/blind/` – Fahima
- `games/deaf/` – Dharani
- `games/physical/` – Varshini
- `components/`, `lib/`, `types/`, and `public/` – shared; coordinate before changing shared files.

## Game result rules
Every game must use the shared function:
`submitResult(studentId, conceptId, isCorrect)`

- Maximum 10 trials.
- Gold: 1–2 attempts.
- Silver: 3–6 attempts.
- Bronze: 7–10 attempts.
- After 10 unsuccessful trials, return the student to the learning section.

## Git and security
- Work on your own feature branch.
- Do not commit `.env.local`, Supabase secret keys, or other credentials.
- Coordinate changes to shared files before committing.
- Open a pull request for review before merging.
