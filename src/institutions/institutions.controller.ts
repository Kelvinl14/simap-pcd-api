import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { Roles } from '../common/decorators/roles.decorator';
import { InstitutionsService } from './institutions.service';
import { CreateInstitutionDto } from './dto/create-institution.dto';
import { UpdateInstitutionDto } from './dto/update-institution.dto';

@ApiTags('Instituições')
@ApiBearerAuth()
@Controller('institutions')
export class InstitutionsController {
  constructor(private institutionsService: InstitutionsService) {}

  @Post()
  @Roles(Role.ADMINISTRADOR)
  @ApiOperation({ summary: 'Criar nova instituição' })
  @ApiResponse({ status: 201, description: 'Instituição criada com sucesso.' })
  @ApiResponse({ status: 409, description: 'CNPJ já cadastrado.' })
  async create(@Body() createInstitutionDto: CreateInstitutionDto) {
    return this.institutionsService.create(createInstitutionDto);
  }

  @Get()
  @Roles(Role.ADMINISTRADOR, Role.GESTOR, Role.OPERADOR, Role.CONSULTA)
  @ApiOperation({ summary: 'Listar todas as instituições' })
  @ApiResponse({ status: 200, description: 'Lista de instituições.' })
  async findAll() {
    return this.institutionsService.findAll();
  }

  @Get(':id')
  @Roles(Role.ADMINISTRADOR, Role.GESTOR, Role.OPERADOR, Role.CONSULTA)
  @ApiOperation({ summary: 'Buscar instituição por ID' })
  @ApiResponse({ status: 200, description: 'Instituição encontrada.' })
  @ApiResponse({ status: 404, description: 'Instituição não encontrada.' })
  async findOne(@Param('id') id: string) {
    return this.institutionsService.findOne(id);
  }

  @Put(':id')
  @Roles(Role.ADMINISTRADOR)
  @ApiOperation({ summary: 'Atualizar instituição' })
  @ApiResponse({ status: 200, description: 'Instituição atualizada com sucesso.' })
  async update(@Param('id') id: string, @Body() updateInstitutionDto: UpdateInstitutionDto) {
    return this.institutionsService.update(id, updateInstitutionDto);
  }

  @Delete(':id')
  @Roles(Role.ADMINISTRADOR)
  @ApiOperation({ summary: 'Desativar instituição' })
  @ApiResponse({ status: 200, description: 'Instituição desativada com sucesso.' })
  async remove(@Param('id') id: string) {
    return this.institutionsService.remove(id);
  }
}
