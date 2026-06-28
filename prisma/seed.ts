import { PrismaClient, Role, Sex, DisabilityType, DisabilityDegree } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import * as dotenv from 'dotenv';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

dotenv.config();

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Iniciando seed...');

  // Limpar dados existentes
  await prisma.disability.deleteMany();
  await prisma.pcd.deleteMany();
  await prisma.user.deleteMany();
  await prisma.institution.deleteMany();

  // ========================================
  // 1. Instituições
  // ========================================
  const secretaria = await prisma.institution.create({
    data: {
      name: 'Secretaria Municipal de Assistência Social',
      cnpj: '12.345.678/0001-01',
      phone: '(86) 3215-7800',
      email: 'semas@municipio.gov.br',
      city: 'Teresina',
      state: 'PI',
      zipCode: '64000-060',
      street: 'Rua Álvaro Mendes',
      number: '1002',
      neighborhood: 'Centro',
      responsible: 'Ana Maria Souza',
    },
  });

  const apae = await prisma.institution.create({
    data: {
      name: 'APAE - Associação de Pais e Amigos dos Excepcionais',
      cnpj: '23.456.789/0001-02',
      phone: '(86) 3221-4500',
      email: 'contato@apae-teresina.org.br',
      city: 'Teresina',
      state: 'PI',
      zipCode: '64015-350',
      street: 'Rua Coelho Rodrigues',
      number: '1500',
      neighborhood: 'Centro',
      responsible: 'Carlos Mendes',
    },
  });

  const cras = await prisma.institution.create({
    data: {
      name: 'CRAS - Centro de Referência de Assistência Social',
      cnpj: '34.567.890/0001-03',
      phone: '(86) 3233-1200',
      email: 'cras.norte@municipio.gov.br',
      city: 'Teresina',
      state: 'PI',
      zipCode: '64002-150',
      street: 'Avenida Miguel Rosa',
      number: '3200',
      neighborhood: 'Zona Norte',
      responsible: 'Fernanda Lima',
    },
  });

  console.log('✅ 3 instituições criadas');

  // ========================================
  // 2. Usuários (um por perfil)
  // ========================================
  const hashedPassword = await bcrypt.hash('admin123', 10);

  await prisma.user.createMany({
    data: [
      {
        name: 'Administrador SIMAP',
        email: 'admin@simap.gov.br',
        password: hashedPassword,
        role: Role.ADMINISTRADOR,
        institutionId: secretaria.id,
      },
      {
        name: 'Maria Gestora',
        email: 'gestor@simap.gov.br',
        password: hashedPassword,
        role: Role.GESTOR,
        institutionId: secretaria.id,
      },
      {
        name: 'João Operador',
        email: 'operador@simap.gov.br',
        password: hashedPassword,
        role: Role.OPERADOR,
        institutionId: apae.id,
      },
      {
        name: 'Ana Consulta',
        email: 'consulta@simap.gov.br',
        password: hashedPassword,
        role: Role.CONSULTA,
        institutionId: cras.id,
      },
    ],
  });

  console.log('✅ 4 usuários criados (senha: admin123)');

  // ========================================
  // 3. PCDs com deficiências
  // ========================================
  const pcdsData = [
    {
      name: 'Maria Silva Santos',
      cpf: '11111111111',
      cns: '898000000000001',
      birthDate: new Date('1985-03-15'),
      sex: Sex.FEMININO,
      phone: '(86) 99901-0001',
      city: 'Teresina',
      state: 'PI',
      neighborhood: 'Centro',
      street: 'Rua 7 de Setembro',
      number: '100',
      institutionId: secretaria.id,
      disabilities: [
        { type: DisabilityType.FISICA, degree: DisabilityDegree.MODERADO, cid: 'G80.0', description: 'Paralisia cerebral espástica' },
      ],
    },
    {
      name: 'João Pedro Oliveira',
      cpf: '22222222222',
      cns: '898000000000002',
      birthDate: new Date('1990-07-22'),
      sex: Sex.MASCULINO,
      phone: '(86) 99902-0002',
      city: 'Teresina',
      state: 'PI',
      neighborhood: 'Zona Leste',
      street: 'Avenida Frei Serafim',
      number: '200',
      institutionId: apae.id,
      disabilities: [
        { type: DisabilityType.VISUAL, degree: DisabilityDegree.SEVERO, cid: 'H54.0', description: 'Cegueira binocular' },
      ],
    },
    {
      name: 'Ana Beatriz Costa',
      cpf: '33333333333',
      birthDate: new Date('2005-11-08'),
      sex: Sex.FEMININO,
      phone: '(86) 99903-0003',
      city: 'Teresina',
      state: 'PI',
      neighborhood: 'Zona Sul',
      street: 'Rua Desembargador Freitas',
      number: '450',
      institutionId: cras.id,
      disabilities: [
        { type: DisabilityType.AUDITIVA, degree: DisabilityDegree.LEVE, cid: 'H90.3', description: 'Perda auditiva neurossensorial bilateral' },
      ],
    },
    {
      name: 'Carlos Eduardo Lima',
      cpf: '44444444444',
      birthDate: new Date('1978-01-30'),
      sex: Sex.MASCULINO,
      city: 'Parnaíba',
      state: 'PI',
      neighborhood: 'Centro',
      institutionId: secretaria.id,
      disabilities: [
        { type: DisabilityType.INTELECTUAL, degree: DisabilityDegree.MODERADO, cid: 'F71', description: 'Retardo mental moderado' },
      ],
    },
    {
      name: 'Fernanda Rodrigues',
      cpf: '55555555555',
      birthDate: new Date('1995-06-12'),
      sex: Sex.FEMININO,
      phone: '(86) 99905-0005',
      city: 'Teresina',
      state: 'PI',
      neighborhood: 'Zona Norte',
      institutionId: apae.id,
      disabilities: [
        { type: DisabilityType.MULTIPLA, degree: DisabilityDegree.SEVERO, cid: 'G80.0', description: 'Paralisia cerebral com comprometimento visual' },
        { type: DisabilityType.VISUAL, degree: DisabilityDegree.MODERADO, cid: 'H54.2', description: 'Baixa visão bilateral' },
      ],
    },
    {
      name: 'Ricardo Almeida',
      cpf: '66666666666',
      birthDate: new Date('2000-09-05'),
      sex: Sex.MASCULINO,
      city: 'Floriano',
      state: 'PI',
      neighborhood: 'Centro',
      institutionId: cras.id,
      disabilities: [
        { type: DisabilityType.FISICA, degree: DisabilityDegree.LEVE, cid: 'M21.0', description: 'Deformidade em valgo' },
      ],
    },
    {
      name: 'Patrícia Mendes',
      cpf: '77777777777',
      birthDate: new Date('1988-12-20'),
      sex: Sex.FEMININO,
      city: 'Picos',
      state: 'PI',
      neighborhood: 'Centro',
      institutionId: secretaria.id,
      disabilities: [
        { type: DisabilityType.PSICOSSOCIAL, degree: DisabilityDegree.MODERADO, cid: 'F20.0', description: 'Esquizofrenia paranoide' },
      ],
    },
    {
      name: 'Lucas Ferreira',
      cpf: '88888888888',
      birthDate: new Date('2010-04-18'),
      sex: Sex.MASCULINO,
      phone: '(86) 99908-0008',
      city: 'Teresina',
      state: 'PI',
      neighborhood: 'Zona Sul',
      institutionId: apae.id,
      disabilities: [
        { type: DisabilityType.INTELECTUAL, degree: DisabilityDegree.LEVE, cid: 'F70', description: 'Retardo mental leve' },
      ],
    },
    {
      name: 'Camila Nascimento',
      cpf: '99999999999',
      birthDate: new Date('1972-08-14'),
      sex: Sex.FEMININO,
      city: 'Teresina',
      state: 'PI',
      neighborhood: 'Centro',
      institutionId: cras.id,
      disabilities: [
        { type: DisabilityType.FISICA, degree: DisabilityDegree.SEVERO, cid: 'G82.2', description: 'Paraplegia' },
      ],
    },
    {
      name: 'Roberto Santos Jr.',
      cpf: '10101010101',
      birthDate: new Date('1999-02-28'),
      sex: Sex.MASCULINO,
      city: 'Parnaíba',
      state: 'PI',
      neighborhood: 'Zona Leste',
      institutionId: secretaria.id,
      disabilities: [
        { type: DisabilityType.AUDITIVA, degree: DisabilityDegree.SEVERO, cid: 'H91.9', description: 'Surdez total' },
        { type: DisabilityType.VISUAL, degree: DisabilityDegree.LEVE, cid: 'H52.1', description: 'Miopia severa' },
      ],
    },
  ];

  for (const { disabilities, ...pcdData } of pcdsData) {
    await prisma.pcd.create({
      data: {
        ...pcdData,
        disabilities: {
          create: disabilities,
        },
      },
    });
  }

  console.log('✅ 10 PCDs criadas com deficiências');
  console.log('');
  console.log('🎉 Seed concluído!');
  console.log('');
  console.log('📋 Credenciais de acesso:');
  console.log('   Admin:    admin@simap.gov.br    / admin123');
  console.log('   Gestor:   gestor@simap.gov.br   / admin123');
  console.log('   Operador: operador@simap.gov.br / admin123');
  console.log('   Consulta: consulta@simap.gov.br / admin123');
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
