import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import * as argon2 from 'argon2';
import { PrismaClient } from '../src/generated/prisma/client.js';

const { DATABASE_URL, ADMIN_PHONE, ADMIN_PASSWORD } = process.env;
if (!DATABASE_URL || !ADMIN_PHONE || !ADMIN_PASSWORD) {
  throw new Error('Set DATABASE_URL, ADMIN_PHONE and ADMIN_PASSWORD in .env');
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: DATABASE_URL }),
});

await prisma.user.upsert({
  where: { phone: ADMIN_PHONE },
  update: {},
  create: {
    phone: ADMIN_PHONE,
    passwordHash: await argon2.hash(ADMIN_PASSWORD),
    role: 'ADMIN',
  },
});

console.log('Admin ready');
await prisma.$disconnect();