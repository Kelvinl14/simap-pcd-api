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
exports.DashboardService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../database/prisma.service");
let DashboardService = class DashboardService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getSummary() {
        const [totalPcds, totalInstitutions, totalUsers, newThisMonth] = await Promise.all([
            this.prisma.pcd.count(),
            this.prisma.institution.count({ where: { active: true } }),
            this.prisma.user.count({ where: { active: true } }),
            this.prisma.pcd.count({
                where: {
                    createdAt: {
                        gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
                    },
                },
            }),
        ]);
        return {
            message: 'Resumo do dashboard.',
            data: {
                totalPcds,
                totalInstitutions,
                totalUsers,
                newThisMonth,
            },
        };
    }
    async getByDisability() {
        const disabilities = await this.prisma.disability.groupBy({
            by: ['type'],
            _count: { type: true },
            orderBy: { _count: { type: 'desc' } },
        });
        const data = disabilities.map((d) => ({
            type: d.type,
            count: d._count.type,
        }));
        return {
            message: 'Total por tipo de deficiência.',
            data,
        };
    }
    async getByCity() {
        const cities = await this.prisma.pcd.groupBy({
            by: ['city'],
            _count: { city: true },
            orderBy: { _count: { city: 'desc' } },
            take: 10,
        });
        const data = cities.map((c) => ({
            city: c.city,
            count: c._count.city,
        }));
        return {
            message: 'Total por município.',
            data,
        };
    }
    async getByInstitution() {
        const institutions = await this.prisma.institution.findMany({
            where: { active: true },
            select: {
                id: true,
                name: true,
                _count: { select: { pcds: true } },
            },
            orderBy: { name: 'asc' },
        });
        const data = institutions.map((i) => ({
            id: i.id,
            name: i.name,
            count: i._count.pcds,
        }));
        return {
            message: 'Total por instituição.',
            data,
        };
    }
    async getRecent() {
        const pcds = await this.prisma.pcd.findMany({
            take: 5,
            orderBy: { createdAt: 'desc' },
            include: {
                disabilities: true,
                institution: true,
            },
        });
        return {
            message: 'Últimos cadastros.',
            data: pcds,
        };
    }
};
exports.DashboardService = DashboardService;
exports.DashboardService = DashboardService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], DashboardService);
//# sourceMappingURL=dashboard.service.js.map