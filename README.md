# Momentum

> A focused productivity workspace for turning intention into consistent progress.

Momentum combines tasks, habits, focus sessions, calendar planning, and productivity reports in one calm workspace. The product is designed around a simple idea: the next step should be clear, and progress should be visible.

## Links

| Resource | Link |
| --- | --- |
| Live demo | [mahmoudalmodalal.github.io/momentum-productivity-suite](https://mahmoudalmodalal.github.io/momentum-productivity-suite/) |
| Repository | [github.com/MahmoudAlmodalal/momentum-productivity-suite](https://github.com/MahmoudAlmodalal/momentum-productivity-suite) |
| Frontend | `frontend/` |
| Backend API | `backend/` |

## Product overview

Momentum gives users one place to plan the day, protect focused work, build repeatable habits, and review the week. The public landing page introduces the product, while the authenticated dashboard provides the operational workspace. The GitHub Pages build is a static frontend preview; registration, sign-in, and persistent account data require a configured API. The frontend bundles its Geist fonts rather than fetching them at build time.

| Area | What it supports |
| --- | --- |
| Tasks | Creation, priorities, statuses, deadlines, filtering, categories, and progress tracking. |
| Habits | Daily routines, streaks, completion history, and consistency tracking. |
| Focus | Pomodoro sessions, focus history, and intentional break cycles. |
| Calendar | A unified view for events, deadlines, and scheduled work. |
| Reports | Productivity summaries and downloadable PDF reports. |
| Account | Registration, login, password recovery, protected routes, and role-aware data. |

## Technology

The repository is organized as a lightweight full-stack application:

| Layer | Technology |
| --- | --- |
| Frontend | Next.js 15, React 19, TypeScript, Tailwind CSS, Lucide icons, Framer Motion, Recharts |
| Backend | Laravel 12, PHP 8.2+, Laravel Sanctum |
| Data | MySQL-compatible database with Laravel migrations and Eloquent models |
| Deployment | Vercel for the Next.js frontend; the Laravel API can be deployed to any PHP-compatible host |

## Repository structure

```text
.
├── frontend/       # Next.js application and authenticated dashboard
├── backend/        # Laravel API, models, policies, jobs, and migrations
├── README.md       # Product and developer documentation
└── LICENSE         # Project license
```

## Local development

### Frontend

```bash
cd frontend
npm install
cp env.sample.txt .env.local
npm run dev
```

The frontend runs on `http://localhost:3000` by default. Set `NEXT_PUBLIC_API_URL` in `.env.local` to the URL of the Laravel API, for example `http://localhost:8000/api`.

### Backend

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
```

Configure the database connection and Sanctum settings in `backend/.env` before running migrations. The API runs on `http://localhost:8000` by default.

### Validation

Run the production build from the frontend directory:

```bash
cd frontend
npm run build
```

The build is expected to complete without TypeScript errors before changes are pushed.

## API surface

Public authentication endpoints include `POST /api/register`, `POST /api/login`, `POST /api/forgot-password`, and `POST /api/reset-password`. Protected endpoints use Laravel Sanctum and cover the authenticated user, tasks, categories, habits, habit entries, calendar events, Pomodoro sessions, and notifications.

## Design direction

Momentum uses a restrained editorial palette built around deep forest green, soft sage, warm amber accents, generous whitespace, and a compact grid texture. The visual system intentionally avoids generic SaaS gradients in favor of a calm, focused atmosphere that matches the product promise.

## License

This project is available for personal use, learning, and future extension.
