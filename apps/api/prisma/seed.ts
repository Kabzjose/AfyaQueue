import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import * as argon2 from 'argon2';
import { PrismaClient } from '../src/generated/prisma/client.js';

const { DATABASE_URL, SEED_STAFF_PASSWORD } = process.env;
if (!DATABASE_URL || !SEED_STAFF_PASSWORD) {
  throw new Error('Set DATABASE_URL and SEED_STAFF_PASSWORD in .env');
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: DATABASE_URL }),
});

// All names are fictional demo data
const clinics = [
  { name: 'Jacaranda Family Clinic', county: 'Nairobi', address: ' Waiyaki way, Westlands', worker: 'Amina Demo', title: 'Clinical Officer' },
  { name: 'Umoja Community Health Centre', county: 'Nairobi', address: ' Umoja', worker: 'Brian Demo', title: 'Nurse' },
  { name: 'Bahari Wellness Clinic', county: 'Mombasa', address: ' Avenue, Nyali', worker: 'Fatma Demo', title: 'Doctor' },
  { name: 'Lakeview Medical Centre', county: 'Kisumu', address: ' Milimani', worker: 'Otieno Demo', title: 'Clinical Officer' },
  { name: 'Flamingo Health Clinic', county: 'Nakuru', address: ', Section 58', worker: 'Wanjiru Demo', title: 'Nurse' },
  { name: 'Highlands Care Clinic', county: 'Uasin Gishu', address: ', Eldoret', worker: 'Kiprono Demo', title: 'Doctor' },
];

const passwordHash = await argon2.hash(SEED_STAFF_PASSWORD);

for (const [i, { worker, title, ...clinic }] of clinics.entries()) {
  const facility =
    (await prisma.facility.findFirst({ where: { name: clinic.name } })) ??
    (await prisma.facility.create({ data: clinic }));

  const phone = `+25470000010${i + 1}`;
  const user = await prisma.user.upsert({
    where: { phone },
    update: {},
    create: { phone, passwordHash, role: 'STAFF' },
  });

  const staff = await prisma.staff.upsert({
    where: { userId: user.id },
    update: {},
    create: { userId: user.id, facilityId: facility.id, fullName: worker, title },
  });

  // Monday to Friday, 08:00-13:00 and 14:00-17:00
  await prisma.schedule.createMany({
    data: [1, 2, 3, 4, 5].flatMap((weekday) => [
      { staffId: staff.id, weekday, startMinute: 480, endMinute: 780, slotMinutes: 20 },
      { staffId: staff.id, weekday, startMinute: 840, endMinute: 1020, slotMinutes: 20 },
    ]),
    skipDuplicates: true,
  });

  console.log(`${clinic.name}: ${worker} (${phone})`);
}

await prisma.$disconnect();