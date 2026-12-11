# AlgoQuest by AlgoUniversity YC S21

We have received immense love and support from our students, successfully placed 20000+ students across MNCs, it's time we give back to the community. 
An open-source cohort-based learning platform where users can browse programs, enroll via integrated payments, and track their progress through a personalized dashboard. Providing sole organisations and educators a ready platform so that they can focus more on the content and imparting education while our team takes care of the engineering efforts :) 

## Features

- Cohort programs with enrollment.
- Course player with curriculum, notes, bookmarks and a knowledge base.
- Dashboard and leaderboard.
- AI flashcards and quiz generation (Groq, with NVIDIA NIM as fallback).
- Capture-the-flag arena (see [docs/ctf.md](docs/ctf.md))
- Passwordless OTP login and single-device account binding
- Product analytics with PostHog (see [docs/analytics/posthog.md](docs/analytics/posthog.md))

## Tech Stack

- **Frontend**: React Router 7 + Tailwind CSS
- **Backend**: Django REST Framework + SimpleJWT
- **Database**: SQLite (dev) / PostgreSQL (prod)
- **Payments**: Razorpay
- **AI**: Groq / NVIDIA NIM (OpenAI-compatible)
- **Analytics**: PostHog

## Prerequisites

- Python 3.12+
- Node.js 20+
- PostgreSQL 16+ (for production)

## Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/AlgoUniversity-Elevate/AlgoQuest-LMS.git
cd AlgoQuest-LMS
```

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Setup environment (optional for dev - uses SQLite by default)
cp .env.example .env

# Run migrations
python manage.py migrate

# Seed data
python manage.py seed_data           # Cohorts & pricing
python manage.py seed_landing_content # Landing page content

# Create admin user
python manage.py createsuperuser

# Start server
python manage.py runserver
```

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

### 4. Access the App

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000/api
- **Admin Panel**: http://localhost:8000/admin

## Using the Makefile

For convenience, you can use the Makefile:

```bash
# Start both backend and frontend
make dev

# Backend only
make backend

# Frontend only
make frontend

# Run migrations
make migrate

# Seed all data
make seed
```

## Project Structure

```
AlgoQuest-LMS/
├── backend/                 # Django REST API
│   ├── config/             # Project settings
│   ├── users/              # User model & auth
│   ├── cohorts/            # Cohort & pricing models
│   ├── content/            # Landing page content (testimonials, FAQs, etc.)
│   ├── enrollments/        # User enrollments
│   ├── payments/           # Razorpay integration
│   ├── curriculum/         # Modules, lessons, assignments
│   ├── knowledge_base/     # Knowledge base content
│   ├── progress/           # Learning progress and streaks
│   ├── ai_gateway/         # AI provider gateway (flashcards, quizzes)
│   ├── ctf/                # Capture-the-flag arena
│   ├── devices/ security/  # Device binding and security
│   ├── showcase/           # Project showcase
│   ├── analytics/          # PostHog events
│   ├── tests/              # Backend tests
│   └── requirements.txt
├── frontend/               # React Router 7 app
│   ├── app/
│   │   ├── routes/         # Page routes
│   │   ├── components/     # React components
│   │   └── lib/            # API client & utilities
│   └── public/
├── docs/                   # Feature docs (CTF, analytics)
├── testing/e2e/            # Playwright end-to-end tests
├── deploy/                 # Production deployment configs
│   ├── README.md           # Deployment guide
│   ├── nginx.conf
│   ├── gunicorn.conf.py
│   └── ecosystem.config.js
└── Makefile
```

## Environment Variables

### Backend (.env)

```bash
# Required for production
DEBUG=False
SECRET_KEY=your-secret-key
DATABASE_URL=postgres://user:pass@localhost:5432/<xxxx>
ALLOWED_HOSTS=yourdomain.com,localhost
CORS_ALLOWED_ORIGINS=https://yourdomain.com

# Razorpay
RAZORPAY_KEY_ID=rzp_test_xxxxx
RAZORPAY_KEY_SECRET=your-secret
```

### Frontend (.env)

```bash
VITE_API_BASE_URL=http://localhost:8000
VITE_RAZORPAY_KEY_ID=rzp_test_xxxxx
```

## Admin Features

The Django admin panel includes:

- **Import/Export**: CSV, Excel, JSON export for all models
- **Content Management**: Testimonials, FAQs, Instructors, etc.
- **Per-Cohort Content**: Assign specific content to each cohort
- **Landing Page Config**: Hero, countdown, stats, and more

## API Endpoints

### Authentication

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/api/auth/signup` | POST | No | Register new user |
| `/api/auth/login` | POST | No | Login, returns JWT |
| `/api/auth/logout` | POST | Yes | Logout |
| `/api/auth/me` | GET | Yes | Get current user |

### Cohorts

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/api/cohorts` | GET | No | List all cohorts |
| `/api/cohorts/<slug>` | GET | No | Get cohort details |

### Content

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/api/content/landing` | GET | No | Landing page content |

### Enrollments

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/api/enrollments` | GET | Yes | List user's enrollments |
| `/api/enrollments` | POST | Yes | Create enrollment |
| `/api/enrollments/check` | GET | Optional | Check enrollment status |

### Payments

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/api/order` | POST | Optional | Create Razorpay order |
| `/api/payment/verify` | POST | No | Verify payment |

## Testing

```bash
make test           # all tests
make test-backend   # backend only
```

See [TESTING.md](TESTING.md) for the full guide. CI runs on every pull request.

## Contributing

Contributions are welcome.

1. Fork the repo and create a branch (`feat/...` or `fix/...`).
2. Keep changes small and focused. Run `make lint` and `make test` before opening a PR.
3. Open a pull request against `main` with a short description of what and why.

Never commit real secrets. Use `.env` files (they are gitignored) and copy from the `.env.example` files. To report a security issue, do not open a public issue. Contact the maintainers privately.


## License

Released under the [MIT License](LICENSE) by [AlgoUniversity](https://www.algouniversity.com/).

The AlgoUniversity name, logos, brand assets and mentor photos are not covered by this license.

With <3 from AlgoUniversity YC S21 ❤️
