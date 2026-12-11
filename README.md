# dars-market

Tutoring marketplace landing page: parents/students send a request, teachers register, and the owner reviews both in a password-protected dashboard.

- `server.js` — Express app (public landing page, JSON form APIs, owner dashboard, CSV export, settings).
- `db.js` — libSQL/Turso client, schema, settings, password hashing.
- `admin-views.js` — owner login and dashboard HTML.
- `public/` — landing page (Arabic RTL default, English toggle).

## Run locally

```bash
npm install
ADMIN_PASSWORD=choose-a-password node server.js   # http://localhost:3000
```

Without `TURSO_DATABASE_URL` the app uses a local SQLite file in `data/`.

## Deploy (Render, free plan)

Blueprint deploy from this repo (`render.yaml`). Set `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` and `ADMIN_PASSWORD` when prompted.

## Owner

- `/admin` — login with the owner password.
- `/admin/panel` — requests, teachers, CSV export, and settings (project name, contact number, password).
