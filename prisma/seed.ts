import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const adminEmail = 'admin@mindware.local';
  const passwordHash = await bcrypt.hash('Admin@12345', 10);

  // ✅ Ensure admin user exists
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      name: 'Administrator',
      email: adminEmail,
      passwordHash,
      role: Role.ADMIN,
    },
  });

  // ✅ Seed features
  await prisma.feature.createMany({
    data: [
      { title: 'GST Billing', description: 'Fast, compliant GST invoicing.' },
      { title: 'Inventory', description: 'Stock, batches & alerts.' },
      { title: 'E-Invoicing', description: 'IRP & QR printouts.' },
    ],
    skipDuplicates: true,
  });

  // ✅ Seed industries
  await prisma.industry.createMany({
    data: [
      { name: 'Retail', description: 'Billing, barcode, offers & loyalty.' },
      { name: 'Pharma', description: 'Batch/expiry, schedule drugs, GSTR.' },
      { name: 'Jewelry', description: 'Purity-wise stock, making charges.' },
      { name: 'FMCG', description: 'Multi-warehouse stock, van sales.' },
    ],
    skipDuplicates: true,
  });

  // ✅ Seed testimonials
  await prisma.testimonial.createMany({
    data: [
      { author: 'Neha S.', company: 'Shree Pharmacy', quote: 'Billing is super quick.' },
      { author: 'Rahul K.', company: 'RK Supermart', quote: 'Inventory insights are great.' },
    ],
    skipDuplicates: true,
  });

  console.log(
    '✅ Database seeded successfully.\n' +
    '   Admin credentials:\n' +
    `   Email: ${adminEmail}\n` +
    '   Password: Admin@12345'
  );
}

// ✅ Proper error handling + disconnection
main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
