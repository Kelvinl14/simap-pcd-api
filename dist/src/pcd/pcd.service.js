"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PcdService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../database/prisma.service");
let PcdService = class PcdService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createPcdDto) {
        const existing = await this.prisma.pcd.findUnique({
            where: { cpf: createPcdDto.cpf },
        });
        if (existing) {
            throw new common_1.ConflictException('CPF já cadastrado.');
        }
        const { disabilities, birthDate, ...pcdData } = createPcdDto;
        const pcd = await this.prisma.pcd.create({
            data: {
                ...pcdData,
                birthDate: birthDate ? new Date(birthDate) : null,
                disabilities: {
                    create: disabilities,
                },
            },
            include: {
                disabilities: true,
                institution: true,
            },
        });
        return {
            message: 'PCD cadastrada com sucesso.',
            data: pcd,
        };
    }
    async findAll(query) {
        const { search, institutionId, disabilityType, city, page = 1, limit = 10 } = query;
        const where = {};
        if (search) {
            where.OR = [
                { name: { contains: search, mode: 'insensitive' } },
                { cpf: { contains: search } },
            ];
        }
        if (institutionId) {
            where.institutionId = institutionId;
        }
        if (disabilityType) {
            where.disabilities = {
                some: { type: disabilityType },
            };
        }
        if (city) {
            where.city = { contains: city, mode: 'insensitive' };
        }
        const [pcds, total] = await Promise.all([
            this.prisma.pcd.findMany({
                where,
                include: {
                    disabilities: true,
                    institution: true,
                },
                orderBy: { createdAt: 'desc' },
                skip: (page - 1) * limit,
                take: limit,
            }),
            this.prisma.pcd.count({ where }),
        ]);
        return {
            message: 'Registros encontrados.',
            data: pcds,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }
    async findOne(id) {
        const pcd = await this.prisma.pcd.findUnique({
            where: { id },
            include: {
                disabilities: true,
                institution: true,
            },
        });
        if (!pcd) {
            throw new common_1.NotFoundException('PCD não encontrada.');
        }
        return {
            message: 'PCD encontrada.',
            data: pcd,
        };
    }
    async update(id, updatePcdDto) {
        await this.findOne(id);
        if (updatePcdDto.cpf) {
            const existing = await this.prisma.pcd.findFirst({
                where: { cpf: updatePcdDto.cpf, NOT: { id } },
            });
            if (existing) {
                throw new common_1.ConflictException('CPF já cadastrado.');
            }
        }
        const { disabilities, birthDate, ...pcdData } = updatePcdDto;
        const updateData = {
            ...pcdData,
        };
        if (birthDate !== undefined) {
            updateData.birthDate = birthDate ? new Date(birthDate) : null;
        }
        if (disabilities) {
            await this.prisma.disability.deleteMany({ where: { pcdId: id } });
            updateData.disabilities = { create: disabilities };
        }
        const pcd = await this.prisma.pcd.update({
            where: { id },
            data: updateData,
            include: {
                disabilities: true,
                institution: true,
            },
        });
        return {
            message: 'PCD atualizada com sucesso.',
            data: pcd,
        };
    }
    async remove(id) {
        await this.findOne(id);
        await this.prisma.pcd.delete({ where: { id } });
        return {
            message: 'PCD removida com sucesso.',
            data: null,
        };
    }
};
exports.PcdService = PcdService;
exports.PcdService = PcdService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PcdService);
//# sourceMappingURL=pcd.service.js.map