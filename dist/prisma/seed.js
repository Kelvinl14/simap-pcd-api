"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcrypt"));
const dotenv = __importStar(require("dotenv"));
const adapter_pg_1 = require("@prisma/adapter-pg");
const pg_1 = require("pg");
dotenv.config();
const pool = new pg_1.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new adapter_pg_1.PrismaPg(pool);
const prisma = new client_1.PrismaClient({ adapter });
async function main() {
    console.log('🌱 Iniciando seed...');
    await prisma.disability.deleteMany();
    await prisma.pcd.deleteMany();
    await prisma.user.deleteMany();
    await prisma.institution.deleteMany();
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
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await prisma.user.createMany({
        data: [
            {
                name: 'Administrador SIMAP',
                email: 'admin@simap.gov.br',
                password: hashedPassword,
                role: client_1.Role.ADMINISTRADOR,
                institutionId: secretaria.id,
            },
            {
                name: 'Maria Gestora',
                email: 'gestor@simap.gov.br',
                password: hashedPassword,
                role: client_1.Role.GESTOR,
                institutionId: secretaria.id,
            },
            {
                name: 'João Operador',
                email: 'operador@simap.gov.br',
                password: hashedPassword,
                role: client_1.Role.OPERADOR,
                institutionId: apae.id,
            },
            {
                name: 'Ana Consulta',
                email: 'consulta@simap.gov.br',
                password: hashedPassword,
                role: client_1.Role.CONSULTA,
                institutionId: cras.id,
            },
        ],
    });
    console.log('✅ 4 usuários criados (senha: admin123)');
    const pcdsData = [
        {
            name: 'Maria Silva Santos',
            cpf: '11111111111',
            cns: '898000000000001',
            birthDate: new Date('1985-03-15'),
            sex: client_1.Sex.FEMININO,
            phone: '(86) 99901-0001',
            city: 'Teresina',
            state: 'PI',
            neighborhood: 'Centro',
            street: 'Rua 7 de Setembro',
            number: '100',
            institutionId: secretaria.id,
            disabilities: [
                { type: client_1.DisabilityType.FISICA, degree: client_1.DisabilityDegree.MODERADO, cid: 'G80.0', description: 'Paralisia cerebral espástica' },
            ],
        },
        {
            name: 'João Pedro Oliveira',
            cpf: '22222222222',
            cns: '898000000000002',
            birthDate: new Date('1990-07-22'),
            sex: client_1.Sex.MASCULINO,
            phone: '(86) 99902-0002',
            city: 'Teresina',
            state: 'PI',
            neighborhood: 'Zona Leste',
            street: 'Avenida Frei Serafim',
            number: '200',
            institutionId: apae.id,
            disabilities: [
                { type: client_1.DisabilityType.VISUAL, degree: client_1.DisabilityDegree.SEVERO, cid: 'H54.0', description: 'Cegueira binocular' },
            ],
        },
        {
            name: 'Ana Beatriz Costa',
            cpf: '33333333333',
            birthDate: new Date('2005-11-08'),
            sex: client_1.Sex.FEMININO,
            phone: '(86) 99903-0003',
            city: 'Teresina',
            state: 'PI',
            neighborhood: 'Zona Sul',
            street: 'Rua Desembargador Freitas',
            number: '450',
            institutionId: cras.id,
            disabilities: [
                { type: client_1.DisabilityType.AUDITIVA, degree: client_1.DisabilityDegree.LEVE, cid: 'H90.3', description: 'Perda auditiva neurossensorial bilateral' },
            ],
        },
        {
            name: 'Carlos Eduardo Lima',
            cpf: '44444444444',
            birthDate: new Date('1978-01-30'),
            sex: client_1.Sex.MASCULINO,
            city: 'Parnaíba',
            state: 'PI',
            neighborhood: 'Centro',
            institutionId: secretaria.id,
            disabilities: [
                { type: client_1.DisabilityType.INTELECTUAL, degree: client_1.DisabilityDegree.MODERADO, cid: 'F71', description: 'Retardo mental moderado' },
            ],
        },
        {
            name: 'Fernanda Rodrigues',
            cpf: '55555555555',
            birthDate: new Date('1995-06-12'),
            sex: client_1.Sex.FEMININO,
            phone: '(86) 99905-0005',
            city: 'Teresina',
            state: 'PI',
            neighborhood: 'Zona Norte',
            institutionId: apae.id,
            disabilities: [
                { type: client_1.DisabilityType.MULTIPLA, degree: client_1.DisabilityDegree.SEVERO, cid: 'G80.0', description: 'Paralisia cerebral com comprometimento visual' },
                { type: client_1.DisabilityType.VISUAL, degree: client_1.DisabilityDegree.MODERADO, cid: 'H54.2', description: 'Baixa visão bilateral' },
            ],
        },
        {
            name: 'Ricardo Almeida',
            cpf: '66666666666',
            birthDate: new Date('2000-09-05'),
            sex: client_1.Sex.MASCULINO,
            city: 'Floriano',
            state: 'PI',
            neighborhood: 'Centro',
            institutionId: cras.id,
            disabilities: [
                { type: client_1.DisabilityType.FISICA, degree: client_1.DisabilityDegree.LEVE, cid: 'M21.0', description: 'Deformidade em valgo' },
            ],
        },
        {
            name: 'Patrícia Mendes',
            cpf: '77777777777',
            birthDate: new Date('1988-12-20'),
            sex: client_1.Sex.FEMININO,
            city: 'Picos',
            state: 'PI',
            neighborhood: 'Centro',
            institutionId: secretaria.id,
            disabilities: [
                { type: client_1.DisabilityType.PSICOSSOCIAL, degree: client_1.DisabilityDegree.MODERADO, cid: 'F20.0', description: 'Esquizofrenia paranoide' },
            ],
        },
        {
            name: 'Lucas Ferreira',
            cpf: '88888888888',
            birthDate: new Date('2010-04-18'),
            sex: client_1.Sex.MASCULINO,
            phone: '(86) 99908-0008',
            city: 'Teresina',
            state: 'PI',
            neighborhood: 'Zona Sul',
            institutionId: apae.id,
            disabilities: [
                { type: client_1.DisabilityType.INTELECTUAL, degree: client_1.DisabilityDegree.LEVE, cid: 'F70', description: 'Retardo mental leve' },
            ],
        },
        {
            name: 'Camila Nascimento',
            cpf: '99999999999',
            birthDate: new Date('1972-08-14'),
            sex: client_1.Sex.FEMININO,
            city: 'Teresina',
            state: 'PI',
            neighborhood: 'Centro',
            institutionId: cras.id,
            disabilities: [
                { type: client_1.DisabilityType.FISICA, degree: client_1.DisabilityDegree.SEVERO, cid: 'G82.2', description: 'Paraplegia' },
            ],
        },
        {
            name: 'Roberto Santos Jr.',
            cpf: '10101010101',
            birthDate: new Date('1999-02-28'),
            sex: client_1.Sex.MASCULINO,
            city: 'Parnaíba',
            state: 'PI',
            neighborhood: 'Zona Leste',
            institutionId: secretaria.id,
            disabilities: [
                { type: client_1.DisabilityType.AUDITIVA, degree: client_1.DisabilityDegree.SEVERO, cid: 'H91.9', description: 'Surdez total' },
                { type: client_1.DisabilityType.VISUAL, degree: client_1.DisabilityDegree.LEVE, cid: 'H52.1', description: 'Miopia severa' },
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
//# sourceMappingURL=seed.js.map