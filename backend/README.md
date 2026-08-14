# Momentum API

The Momentum API is a Laravel 12 service that provides authentication, productivity data, and protected user-specific resources for the Next.js frontend.

## Stack

- PHP 8.2+
- Laravel 12
- Laravel Sanctum for token-based authentication
- Eloquent ORM and Laravel migrations
- PHPUnit and Laravel Pint for quality checks

## Setup

```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
```

Set the database connection in `.env` before running migrations. The default local API URL is `http://localhost:8000`.

## Routes

| Group | Endpoints |
| --- | --- |
| Authentication | `POST /api/register`, `POST /api/login`, `POST /api/logout` |
| Password recovery | `POST /api/forgot-password`, `POST /api/reset-password` |
| Account | `GET /api/user` |
| Productivity | REST resources for `tasks`, `categories`, `habits`, `habit-entries`, `calendar-events`, and `pomodoro-sessions` |
| Notifications | Protected index, update, and delete operations under `/api/notifications` |

All protected routes require a valid Laravel Sanctum bearer token. User-owned resources are scoped through the relevant controllers and policies.

## Quality checks

```bash
php artisan test
vendor/bin/pint --test
```

## Project conventions

Controllers should remain focused on request orchestration and validation, while domain behavior belongs in models, policies, jobs, or dedicated services. New resources should include a migration, model, controller, policy where appropriate, and feature tests.
