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
exports.CreatePcdDto = exports.CreateDisabilityDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const client_1 = require("@prisma/client");
class CreateDisabilityDto {
    type;
    degree;
    cid;
    description;
}
exports.CreateDisabilityDto = CreateDisabilityDto;
__decorate([
    (0, swagger_1.ApiProperty)({ enum: client_1.DisabilityType, example: client_1.DisabilityType.FISICA }),
    (0, class_validator_1.IsEnum)(client_1.DisabilityType, { message: 'Tipo de deficiência inválido.' }),
    __metadata("design:type", String)
], CreateDisabilityDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: client_1.DisabilityDegree, example: client_1.DisabilityDegree.MODERADO }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(client_1.DisabilityDegree, { message: 'Grau de deficiência inválido.' }),
    __metadata("design:type", String)
], CreateDisabilityDto.prototype, "degree", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'G80.0', description: 'Código CID-10' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateDisabilityDto.prototype, "cid", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'Paralisia cerebral espástica' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateDisabilityDto.prototype, "description", void 0);
class CreatePcdDto {
    name;
    cpf;
    cns;
    birthDate;
    sex;
    phone;
    email;
    zipCode;
    street;
    number;
    neighborhood;
    city;
    state;
    institutionId;
    observations;
    disabilities;
}
exports.CreatePcdDto = CreatePcdDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Maria Silva Santos', description: 'Nome completo' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'O nome é obrigatório.' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreatePcdDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '12345678900', description: 'CPF (apenas números)' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'O CPF é obrigatório.' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreatePcdDto.prototype, "cpf", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '898000000000000', description: 'Cartão Nacional de Saúde' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreatePcdDto.prototype, "cns", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '1990-05-15', description: 'Data de nascimento' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreatePcdDto.prototype, "birthDate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: client_1.Sex, example: client_1.Sex.FEMININO }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(client_1.Sex, { message: 'Sexo inválido.' }),
    __metadata("design:type", String)
], CreatePcdDto.prototype, "sex", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '(11) 98765-4321' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreatePcdDto.prototype, "phone", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'maria@email.com' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreatePcdDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '01001-000' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreatePcdDto.prototype, "zipCode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'Rua das Flores' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreatePcdDto.prototype, "street", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '123' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreatePcdDto.prototype, "number", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'Centro' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreatePcdDto.prototype, "neighborhood", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'São Paulo', description: 'Cidade' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'A cidade é obrigatória.' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreatePcdDto.prototype, "city", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'SP', description: 'Estado (UF)' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'O estado é obrigatório.' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreatePcdDto.prototype, "state", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'ID da instituição responsável' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)('4', { message: 'ID da instituição inválido.' }),
    __metadata("design:type", String)
], CreatePcdDto.prototype, "institutionId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'Necessita de acompanhamento mensal.' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreatePcdDto.prototype, "observations", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [CreateDisabilityDto], description: 'Lista de deficiências' }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => CreateDisabilityDto),
    __metadata("design:type", Array)
], CreatePcdDto.prototype, "disabilities", void 0);
//# sourceMappingURL=create-pcd.dto.js.map