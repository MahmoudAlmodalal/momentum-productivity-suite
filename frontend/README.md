# Momentum Web

The Momentum web application is built with Next.js 15, React 19, TypeScript, and Tailwind CSS. It contains the public product experience, authentication flows, and the protected productivity dashboard.

## Run locally

```bash
npm install
cp env.sample.txt .env.local
npm run dev
```

Open `http://localhost:3000` in a browser. Set `NEXT_PUBLIC_API_URL` in `.env.local` to the Laravel API base URL, such as `http://localhost:8000/api`.

## Build for production

```bash
npm run build
npm run start
```

The build runs the Next.js type checker and static page generation. Keep the frontend and backend API origins aligned before testing authentication or dashboard data.

## Main routes

| Route | Purpose |
| --- | --- |
| `/` | Momentum product landing page |
| `/login` | User sign-in |
| `/register` | New account creation |
| `/forgot` | Password recovery |
| `/dashboard` | Authenticated workspace overview |
| `/dashboard/tasks` | Task management |
| `/dashboard/habits` | Habit tracking |
| `/dashboard/pomodoro` | Focus sessions |
| `/dashboard/calendar` | Calendar planning |
| `/dashboard/reports` | Productivity reports |

## Frontend conventions

Reusable API behavior belongs in `src/lib/api.ts`, auth state belongs in `src/lib/auth.ts` and `src/lib/hooks.ts`, and page-level experiences live under `src/app`. New UI should preserve the Momentum design language: deep forest green, sage surfaces, warm amber highlights, generous spacing, visible focus states, and responsive layouts.
