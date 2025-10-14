# feedback-system-mvp

Proyecto MVP con frontend (React + Vite) y backend (Node + Express + Prisma + SQLite).

### Pasos rápidos para ejecutar localmente (macOS)
1. Clonar / descomprimir este repo en tu máquina.
2. Backend:
   - cd backend
   - npm install
   - npx prisma generate
   - npx prisma migrate dev --name init
   - node scripts_createAdmin.js   # crea demo-local admin (email admin@demo.com / pass admin123)
   - npm run dev
3. Frontend:
   - cd frontend
   - npm install
   - npm run dev
4. Abrir http://localhost:5173/feedback/demo-local  o http://localhost:5173/admin/login

Nota: vite proxy redirige /api al backend en http://localhost:4000

