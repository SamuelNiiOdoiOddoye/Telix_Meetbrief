# Telix Meetbrief

Telix Meetbrief is an AI-powered meeting intelligence application based on the supplied design system and implementation prompt.

## Repository layout

- `frontend/`: React, Vite, TypeScript, and Bootstrap 5 application
- `backend/`: Django, Django REST Framework, and PostgreSQL application
- `design/`: supplied visual source of truth
- `IMPLEMENTATION_ROADMAP.md`: Phase 0 audit and dependency-ordered roadmap

## Local setup

### Prerequisites

- Node.js 20+
- Python 3.12+
- PostgreSQL 16+ (or Docker with Compose)

### PostgreSQL

Start PostgreSQL with Docker Compose:

```powershell
docker compose up -d postgres
```

### Backend

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
python manage.py migrate
python manage.py runserver
```

The API health endpoint is `http://localhost:8000/api/v1/health/`.

For a database-free local smoke test, set `DATABASE_ENGINE=sqlite` in `backend/.env`. PostgreSQL is the supported default and production configuration.

### Frontend

```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

The frontend is available at `http://localhost:5173`.

## Security

Never commit real secrets or AI provider credentials. Environment templates contain placeholders or local-only development values only.
