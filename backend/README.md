# Backend - feedback-system-mvp

Stack: Node + Express + Prisma + SQLite + JWT

Setup:
1. cd backend
2. npm install
3. npx prisma generate
4. npx prisma migrate dev --name init   # creates SQLite DB dev.db
5. npm run dev

Create admin (after migrate/generate):
- node scripts_createAdmin.js

Env:
- .env is included with example variables.

Endpoints:
- POST /api/feedback/:business_id  (public)
- POST /api/auth/login             (admin login)
- POST /api/business               (create business)
- GET  /api/business/slug/:slug    (resolve slug -> business)
- GET  /api/business/:id/stats     (requires JWT)
- GET  /api/business/qr/:slug      (returns QR dataURL)
