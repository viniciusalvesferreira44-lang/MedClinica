import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  // List all clinics
  const clinicas = await prisma.clinica.findMany();
  console.log('Total de clínicas:', clinicas.length);
  clinicas.forEach(c => console.log('ID:', c.id, '| Nome:', c.nome));
  
  // Update the first one
  const result = await prisma.clinica.update({
    where: { id: clinicas[0].id },
    data: {
      nome: "MedClinica",
      endereco: "Rua Joaquim de Matos",
      telefone: "31997880972",
      instrucoesChegada: "Horário de funcionamento: 8:00 as 22:00. Apresente-se com 15 minutos de antecedência.",
    }
  });
  console.log('Atualizado:', JSON.stringify(result, null, 2));
  
  // Verify
  const updated = await prisma.clinica.findFirst({ where: { nome: "MedClinica" } });
  console.log('Verificação:', JSON.stringify(updated, null, 2));
}

main().finally(() => prisma.$disconnect());