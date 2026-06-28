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
exports.PcdController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const client_1 = require("@prisma/client");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const pcd_service_1 = require("./pcd.service");
const create_pcd_dto_1 = require("./dto/create-pcd.dto");
const update_pcd_dto_1 = require("./dto/update-pcd.dto");
const query_pcd_dto_1 = require("./dto/query-pcd.dto");
let PcdController = class PcdController {
    pcdService;
    constructor(pcdService) {
        this.pcdService = pcdService;
    }
    async create(createPcdDto) {
        return this.pcdService.create(createPcdDto);
    }
    async findAll(query) {
        return this.pcdService.findAll(query);
    }
    async findOne(id) {
        return this.pcdService.findOne(id);
    }
    async update(id, updatePcdDto) {
        return this.pcdService.update(id, updatePcdDto);
    }
    async remove(id) {
        return this.pcdService.remove(id);
    }
};
exports.PcdController = PcdController;
__decorate([
    (0, common_1.Post)(),
    (0, roles_decorator_1.Roles)(client_1.Role.ADMINISTRADOR, client_1.Role.GESTOR, client_1.Role.OPERADOR),
    (0, swagger_1.ApiOperation)({ summary: 'Cadastrar nova PCD' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'PCD cadastrada com sucesso.' }),
    (0, swagger_1.ApiResponse)({ status: 409, description: 'CPF já cadastrado.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_pcd_dto_1.CreatePcdDto]),
    __metadata("design:returntype", Promise)
], PcdController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, roles_decorator_1.Roles)(client_1.Role.ADMINISTRADOR, client_1.Role.GESTOR, client_1.Role.OPERADOR, client_1.Role.CONSULTA),
    (0, swagger_1.ApiOperation)({ summary: 'Listar PCDs com filtros e paginação' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de PCDs.' }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_pcd_dto_1.QueryPcdDto]),
    __metadata("design:returntype", Promise)
], PcdController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, roles_decorator_1.Roles)(client_1.Role.ADMINISTRADOR, client_1.Role.GESTOR, client_1.Role.OPERADOR, client_1.Role.CONSULTA),
    (0, swagger_1.ApiOperation)({ summary: 'Buscar PCD por ID' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'PCD encontrada.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'PCD não encontrada.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PcdController.prototype, "findOne", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, roles_decorator_1.Roles)(client_1.Role.ADMINISTRADOR, client_1.Role.GESTOR, client_1.Role.OPERADOR),
    (0, swagger_1.ApiOperation)({ summary: 'Atualizar PCD' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'PCD atualizada com sucesso.' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_pcd_dto_1.UpdatePcdDto]),
    __metadata("design:returntype", Promise)
], PcdController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, roles_decorator_1.Roles)(client_1.Role.ADMINISTRADOR, client_1.Role.GESTOR),
    (0, swagger_1.ApiOperation)({ summary: 'Remover PCD' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'PCD removida com sucesso.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PcdController.prototype, "remove", null);
exports.PcdController = PcdController = __decorate([
    (0, swagger_1.ApiTags)('PCD'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)('pcd'),
    __metadata("design:paramtypes", [pcd_service_1.PcdService])
], PcdController);
//# sourceMappingURL=pcd.controller.js.map