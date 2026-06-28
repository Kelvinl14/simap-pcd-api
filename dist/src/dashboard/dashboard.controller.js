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
exports.DashboardController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const client_1 = require("@prisma/client");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const dashboard_service_1 = require("./dashboard.service");
let DashboardController = class DashboardController {
    dashboardService;
    constructor(dashboardService) {
        this.dashboardService = dashboardService;
    }
    async getSummary() {
        return this.dashboardService.getSummary();
    }
    async getByDisability() {
        return this.dashboardService.getByDisability();
    }
    async getByCity() {
        return this.dashboardService.getByCity();
    }
    async getByInstitution() {
        return this.dashboardService.getByInstitution();
    }
    async getRecent() {
        return this.dashboardService.getRecent();
    }
};
exports.DashboardController = DashboardController;
__decorate([
    (0, common_1.Get)('summary'),
    (0, swagger_1.ApiOperation)({ summary: 'Resumo geral do dashboard' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Totais gerais.' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DashboardController.prototype, "getSummary", null);
__decorate([
    (0, common_1.Get)('by-disability'),
    (0, swagger_1.ApiOperation)({ summary: 'Total por tipo de deficiência' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Agrupamento por deficiência.' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DashboardController.prototype, "getByDisability", null);
__decorate([
    (0, common_1.Get)('by-city'),
    (0, swagger_1.ApiOperation)({ summary: 'Total por município' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Agrupamento por cidade.' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DashboardController.prototype, "getByCity", null);
__decorate([
    (0, common_1.Get)('by-institution'),
    (0, swagger_1.ApiOperation)({ summary: 'Total por instituição' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Agrupamento por instituição.' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DashboardController.prototype, "getByInstitution", null);
__decorate([
    (0, common_1.Get)('recent'),
    (0, swagger_1.ApiOperation)({ summary: 'Últimos 5 cadastros' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Cadastros recentes.' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DashboardController.prototype, "getRecent", null);
exports.DashboardController = DashboardController = __decorate([
    (0, swagger_1.ApiTags)('Dashboard'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)('dashboard'),
    (0, roles_decorator_1.Roles)(client_1.Role.ADMINISTRADOR, client_1.Role.GESTOR, client_1.Role.OPERADOR, client_1.Role.CONSULTA),
    __metadata("design:paramtypes", [dashboard_service_1.DashboardService])
], DashboardController);
//# sourceMappingURL=dashboard.controller.js.map