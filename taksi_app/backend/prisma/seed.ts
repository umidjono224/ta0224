import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

/**
 * Database seed - test ma'lumotlarini qo'shish
 */
async function main() {
  console.log('🌱 Database seed boshlandi...');

  // Admin user
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { telefon: '+998901234567' },
    update: {},
    create: {
      nomi: 'Admin',
      telefon: '+998901234567',
      password: adminPassword,
      rol: 'ADMIN',
      aktiv: true
    }
  });

  console.log('✅ Admin foydalanuvchi:', admin);

  // Test haydovchilar
  for (let i = 1; i <= 5; i++) {
    const driverPassword = await bcrypt.hash('driver123', 10);
    const driver = await prisma.user.upsert({
      where: { telefon: `+998901234${50 + i}` },
      update: {},
      create: {
        nomi: `Haydovchi ${i}`,
        telefon: `+998901234${50 + i}`,
        password: driverPassword,
        rol: 'HAYDOVCHI',
        aktiv: true
      }
    });

    // Haydovchi profili
    const haydovchi = await prisma.haydovchi.upsert({
      where: { userId: driver.id },
      update: {},
      create: {
        userId: driver.id,
        pasport_raqami: `AA${100000 + i}`,
        guvohnoma_raqami: `DL${100000 + i}`,
        guvohnoma_muddati: new Date('2030-12-31'),
        holati: 'OFFLINE',
        latitude: 41.2995 + (i * 0.001),
        longitude: 69.2401 + (i * 0.001),
        o_rtacha_reyting: 4.5 + (Math.random() * 0.5)
      }
    });

    // Avtomobil
    const cars = [
      { marka: 'Matiz', modeli: 'Spark', rangi: 'Qora' },
      { marka: 'Chevrolet', modeli: 'Nexia', rangi: 'Oq' },
      { marka: 'Hyundai', modeli: 'i10', rangi: 'Ko\'k' },
      { marka: 'Daewoo', modeli: 'Matiz', rangi: 'Qizil' },
      { marka: 'Uzuki', modeli: 'Alto', rangi: 'Sariq' }
    ];

    const car = cars[i - 1];
    await prisma.avtomobil.upsert({
      where: { haydovchiId: haydovchi.id },
      update: {},
      create: {
        haydovchiId: haydovchi.id,
        marka: car.marka,
        modeli: car.modeli,
        yili: 2020 + i,
        rangi: car.rangi,
        raqami: `01A${100 + i}AA`,
        o_rindisi: 4,
        suvga_chidami: 'AC bor',
        tekshirildi: true,
        aktiv: true
      }
    });

    console.log(`✅ Haydovchi ${i} yaratildi`);
  }

  // Test mijozlar
  for (let i = 1; i <= 10; i++) {
    const passengerPassword = await bcrypt.hash('passenger123', 10);
    await prisma.user.upsert({
      where: { telefon: `+998901234${100 + i}` },
      update: {},
      create: {
        nomi: `Mihvoza ${i}`,
        telefon: `+998901234${100 + i}`,
        password: passengerPassword,
        rol: 'MIJOZ',
        aktiv: true
      }
    });
  }

  console.log('✅ Test mijozlar yaratildi');

  // Sozlamalar
  await prisma.sozlamalar.upsert({
    where: { id: 'default' },
    update: {},
    create: {
      id: 'default',
      boshlang_narx: 5000,
      km_narx: 1000,
      vaqt_narx: 500,
      kommissiya_foiz: 20,
      max_masofa: 50
    }
  });

  console.log('✅ Sozlamalar yaratildi');
  console.log('🌱 Seed tugadi!');
}

main()
  .catch((e) => {
    console.error('❌ Seed xatosi:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
