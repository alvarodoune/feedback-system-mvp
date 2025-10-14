import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';
dotenv.config();

const prisma = new PrismaClient();

const run = async () => {
  const pass = await bcrypt.hash('admin123', 10);
  const b = await prisma.business.create({ data: { name: 'Animalitos', qrSlug: 'animalitos-tienda' } });
  const u = await prisma.user.create({ data: { email: 'admin@demo.com', password: pass, businessId: b.id } });
  console.log('Admin creado:', u.email, 'Business id:', b.id);
  process.exit(0);
};

run().catch(e => { console.error(e); process.exit(1); });
