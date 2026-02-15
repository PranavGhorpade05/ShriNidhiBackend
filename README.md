# ShriShriNidhi - Backend

Setup

1. Copy `.env.example` to `.env` and fill values.
2. Create MySQL database (see `sql/schema.sql`).
3. Install dependencies and start:

```bash
cd server
npm install
npm run dev
```

Endpoints
- `GET /api/health` — health check
- `POST /api/auth/register` — register {name,email,password}
- `POST /api/auth/login` — login {email,password}
