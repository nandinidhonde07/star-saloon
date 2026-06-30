<<<<<<< HEAD
# Star Saloon

AI Powered Smart Salon Management System — a cloud-based platform for salon owners to manage appointments, billing, inventory, and analytics, with future AI voice and CCTV capabilities.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React, Tailwind CSS, React Router, React Query, Recharts |
| Backend | FastAPI, SQLAlchemy, JWT |
| Database | PostgreSQL |
| Deployment | Docker, Docker Compose |

## Project Structure

```
barbour_shop/
├── backend/          # FastAPI API server
│   └── app/
│       ├── models.py       # Database models
│       ├── routers/        # API endpoints
│       └── main.py
├── frontend/         # React SPA
│   └── src/
│       ├── pages/          # Public & dashboard pages
│       └── api/            # API client
└── docker-compose.yml
```

## Quick Start

### Option 1: Docker (recommended)

```bash
docker compose up --build
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

### Option 2: Local development

**1. Backend** (uses SQLite by default — no database setup required):

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload
```

**2. Frontend:**

```bash
cd frontend
npm install
npm run dev
```

## Demo Credentials

| Role | Mobile | Password |
|------|--------|----------|
| Owner | 9999999999 | owner123 |

Demo data (services, barbers, inventory) is seeded automatically on first startup.

## Phase 1 Features (Implemented)

- JWT authentication (Owner, Barber, Receptionist roles)
- Public website (Home, About, Services, Team, Booking, Contact)
- Appointment booking (public + staff)
- Walk-in management
- Customer, Service, Barber CRUD
- Billing / payments with customer stats update
- Owner dashboard with KPIs, revenue chart, payment breakdown
- Inventory tracking with low-stock alerts

## Roadmap

| Phase | Focus |
|-------|-------|
| 2 | Analytics, notifications, PDF/Excel reports |
| 3 | AI voice automation (Whisper + billing extraction) |
| 4 | AI CCTV chair monitoring |
| 5 | Anti-fraud engine |
| 6 | Multi-branch SaaS |

## API Overview

| Endpoint | Description |
|----------|-------------|
| `POST /api/auth/login/json` | Login |
| `GET /api/services/` | List services |
| `GET /api/barbers/` | List barbers |
| `POST /api/appointments/book` | Public booking |
| `GET /api/dashboard/kpis` | Owner KPIs |
| `POST /api/walk-ins` | Register walk-in |
| `POST /api/payments` | Record payment |

Full interactive docs at `/docs` when the backend is running.
=======
# star-saloon
>>>>>>> c45d419b30d9bdc28c1b2c75b0ab5314e09099bd
