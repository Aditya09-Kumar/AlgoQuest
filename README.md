# AlgoQuest LMS

A cohort-based learning management system for AI/ML programs.

## Tech Stack

- **Frontend**: Remix (React SSR) + Tailwind CSS
- **Backend**: Django REST Framework
- **Database**: PostgreSQL
- **Cache**: Redis (Docker)
- **Payments**: Razorpay

## Prerequisites

- Python 3.12+
- Node.js 20+
- PostgreSQL 16+
- Docker (for Redis)

## Quick Start

### 1. Clone and Install

```bash
# Install all dependencies
make install
```

### 2. Setup Database

```bash
# Create PostgreSQL database
make db-create

# Run migrations
make db-migrate

# Create admin user
make superuser
```

### 3. Configure Environment

```bash
# Backend
cp backend/.env.example backend/.env
# Edit backend/.env with your settings

# Frontend
cp frontend/.env.example frontend/.env
# Edit frontend/.env with your settings
```

### 4. Start Development Servers

```bash
# Terminal 1: Start Redis
make redis

# Terminal 2: Start Django (http://localhost:8000)
make dev-backend

# Terminal 3: Start Remix (http://localhost:3000)
make dev-frontend
```

## Project Structure

```
algoquest-lms/
├── backend/                 # Django API
│   ├── algoquest/          # Project settings
│   ├── apps/               # Django apps
│   │   ├── users/          # User management
│   │   ├── cohorts/        # Cohort & pricing
│   │   ├── applications/   # User applications
│   │   └── payments/       # Razorpay integration
│   └── requirements/       # Python dependencies
├── frontend/               # Remix application
│   ├── app/
│   │   ├── routes/         # Page routes
│   │   ├── components/     # React components
│   │   └── lib/            # Utilities
│   └── public/             # Static assets
├── poc/                    # Documentation (gitignored)
│   └── docs/               # Project docs
└── docker-compose.yml      # Redis container
```

## Available Commands

```bash
make help           # Show all commands
make install        # Install all dependencies
make dev            # Instructions for running dev servers
make lint           # Run linters
make test           # Run tests
make db-migrate     # Run database migrations
make superuser      # Create admin user
```

## API Endpoints

### Authentication
- `POST /api/auth/register/` - Register new user
- `POST /api/auth/login/` - Get JWT tokens
- `POST /api/auth/refresh/` - Refresh access token
- `GET /api/auth/me/` - Get current user

### Cohorts
- `GET /api/cohorts/` - List active cohorts
- `GET /api/cohorts/featured/` - Get featured cohort
- `GET /api/cohorts/{slug}/` - Get cohort details

### Applications
- `POST /api/applications/` - Create application
- `GET /api/applications/` - List user's applications
- `GET /api/applications/enrollments/` - List enrollments

### Payments
- `POST /api/payments/create-order/` - Create Razorpay order
- `POST /api/payments/verify/` - Verify payment
- `GET /api/payments/orders/` - Order history

## Admin Panel

Access Django admin at `http://localhost:8000/admin/`

## License

Proprietary - AlgoUniversity
