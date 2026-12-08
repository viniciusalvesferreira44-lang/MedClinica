import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const clinica = await prisma.clinica.findFirst();
  console.log('Clínica:', JSON.stringify(clinica, null, 2));
}

main().finally(() => prisma.$disconnect());