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
exports.InstitutionsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../database/prisma.service");
let InstitutionsService = class InstitutionsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createInstitutionDto) {
        const existing = await this.prisma.institution.findUnique({
            where: { cnpj: createInstitutionDto.cnpj },
        });
        if (existing) {
            throw new common_1.ConflictException('CNPJ já cadastrado.');
        }
        const institution = await this.prisma.institution.create({
            data: createInstitutionDto,
        });
        return {
            message: 'Instituição criada com sucesso.',
            data: institution,
        };
    }
    async findAll() {
        const institutions = await this.prisma.institution.findMany({
            orderBy: { name: 'asc' },
            include: { _count: { select: { users: true, pcds: true } } },
        });
        return {
            message: 'Instituições encontradas.',
            data: institutions,
        };
    }
    async findOne(id) {
        const institution = await this.prisma.institution.findUnique({
            where: { id },
            include: { _count: { select: { users: true, pcds: true } } },
        });
        if (!institution) {
            throw new common_1.NotFoundException('Instituição não encontrada.');
        }
        return {
            message: 'Instituição encontrada.',
            data: institution,
        };
    }
    async update(id, updateInstitutionDto) {
        await this.findOne(id);
        if (updateInstitutionDto.cnpj) {
            const existing = await this.prisma.institution.findFirst({
                where: { cnpj: updateInstitutionDto.cnpj, NOT: { id } },
            });
            if (existing) {
                throw new common_1.ConflictException('CNPJ já cadastrado.');
            }
        }
        const institution = await this.prisma.institution.update({
            where: { id },
            data: updateInstitutionDto,
        });
        return {
            message: 'Instituição atualizada com sucesso.',
            data: institution,
        };
    }
    async remove(id) {
        await this.findOne(id);
        await this.prisma.institution.update({
            where: { id },
            data: { active: false },
        });
        return {
            message: 'Instituição desativada com sucesso.',
            data: null,
        };
    }
};
exports.InstitutionsService = InstitutionsService;
exports.InstitutionsService = InstitutionsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], InstitutionsService);
//# sourceMappingURL=institutions.service.js.map