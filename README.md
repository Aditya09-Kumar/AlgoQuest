# AlgoQuest LMS

A learning platform where users can browse cohorts, enroll via integrated payments, and track their progress through a personalized dashboard.

## Tech Stack

- **Frontend**: React Router 7 + Tailwind CSS
- **Backend**: Django REST Framework + SimpleJWT
- **Database**: PostgreSQL
- **Payments**: Razorpay

## Prerequisites

- Python 3.12+
- Node.js 20+
- PostgreSQL 16+

## Quick Start

### 1. Clone and Setup Backend

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Setup environment
cp .env.example .env
# Edit .env with your database and Razorpay credentials

# Create database
createdb algoquest  # Or use psql

# Run migrations
python manage.py migrate

# Seed demo data
python manage.py seed_data

# Create admin user (optional)
python manage.py createsuperuser
```

### 2. Setup Frontend

```bash
cd frontend

# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env with your Razorpay key
```

### 3. Start Development Servers

```bash
# Terminal 1: Backend (http://localhost:8000)
cd backend
source venv/bin/activate
python manage.py runserver

# Terminal 2: Frontend (http://localhost:5173)
cd frontend
npm run dev
```

## Project Structure

```
algoquest-lms/
├── backend/                 # Django REST API
│   ├── config/             # Project settings
│   ├── users/              # User model & auth endpoints
│   ├── cohorts/            # Cohort & pricing models
│   ├── enrollments/        # User enrollments
│   ├── payments/           # Razorpay integration
│   └── requirements.txt
├── frontend/               # React Router 7 app
│   ├── app/
│   │   ├── routes/         # Page routes
│   │   ├── components/     # React components
│   │   ├── lib/            # API client & utilities
│   │   └── data/           # Type definitions
│   └── public/
└── docker-compose.yml
```

## Environment Variables

### Backend (.env)

```
DEBUG=True
SECRET_KEY=your-secret-key
DATABASE_URL=postgres://user:pass@localhost:5432/algoquest
RAZORPAY_KEY_ID=rzp_test_xxxxx
RAZORPAY_KEY_SECRET=your-secret
```

### Frontend (.env)

```
VITE_API_BASE_URL=http://localhost:8000
VITE_RAZORPAY_KEY_ID=rzp_test_xxxxx
```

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
| `/api/cohorts` | GET | No | List all cohorts + pricing plans |
| `/api/cohorts/<slug>` | GET | No | Get cohort by slug |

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
| `/api/payment/verify` | POST | No | Verify payment signature |

## Demo Accounts

After running `python manage.py seed_data`:

| Email | Password |
|-------|----------|
| demo@algoquest.com | demo123 |
| test@example.com | test123 |

## Admin Panel

Access Django admin at http://localhost:8000/admin/

## License

Proprietary - AlgoUniversity
