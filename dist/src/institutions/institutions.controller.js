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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InstitutionsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const client_1 = require("@prisma/client");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const institutions_service_1 = require("./institutions.service");
const create_institution_dto_1 = require("./dto/create-institution.dto");
const update_institution_dto_1 = require("./dto/update-institution.dto");
let InstitutionsController = class InstitutionsController {
    institutionsService;
    constructor(institutionsService) {
        this.institutionsService = institutionsService;
    }
    async create(createInstitutionDto) {
        return this.institutionsService.create(createInstitutionDto);
    }
    async findAll() {
        return this.institutionsService.findAll();
    }
    async findOne(id) {
        return this.institutionsService.findOne(id);
    }
    async update(id, updateInstitutionDto) {
        return this.institutionsService.update(id, updateInstitutionDto);
    }
    async remove(id) {
        return this.institutionsService.remove(id);
    }
};
exports.InstitutionsController = InstitutionsController;
__decorate([
    (0, common_1.Post)(),
    (0, roles_decorator_1.Roles)(client_1.Role.ADMINISTRADOR),
    (0, swagger_1.ApiOperation)({ summary: 'Criar nova instituição' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Instituição criada com sucesso.' }),
    (0, swagger_1.ApiResponse)({ status: 409, description: 'CNPJ já cadastrado.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_institution_dto_1.CreateInstitutionDto]),
    __metadata("design:returntype", Promise)
], InstitutionsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, roles_decorator_1.Roles)(client_1.Role.ADMINISTRADOR, client_1.Role.GESTOR, client_1.Role.OPERADOR, client_1.Role.CONSULTA),
    (0, swagger_1.ApiOperation)({ summary: 'Listar todas as instituições' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de instituições.' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], InstitutionsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, roles_decorator_1.Roles)(client_1.Role.ADMINISTRADOR, client_1.Role.GESTOR, client_1.Role.OPERADOR, client_1.Role.CONSULTA),
    (0, swagger_1.ApiOperation)({ summary: 'Buscar instituição por ID' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Instituição encontrada.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Instituição não encontrada.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], InstitutionsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, roles_decorator_1.Roles)(client_1.Role.ADMINISTRADOR),
    (0, swagger_1.ApiOperation)({ summary: 'Atualizar instituição' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Instituição atualizada com sucesso.' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_institution_dto_1.UpdateInstitutionDto]),
    __metadata("design:returntype", Promise)
], InstitutionsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, roles_decorator_1.Roles)(client_1.Role.ADMINISTRADOR),
    (0, swagger_1.ApiOperation)({ summary: 'Desativar instituição' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Instituição desativada com sucesso.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], InstitutionsController.prototype, "remove", null);
exports.InstitutionsController = InstitutionsController = __decorate([
    (0, swagger_1.ApiTags)('Instituições'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)('institutions'),
    __metadata("design:paramtypes", [institutions_service_1.InstitutionsService])
], InstitutionsController);
//# sourceMappingURL=institutions.controller.js.map