import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { Roles } from '../common/decorators/roles.decorator';
import { PcdService } from './pcd.service';
import { CreatePcdDto } from './dto/create-pcd.dto';
import { UpdatePcdDto } from './dto/update-pcd.dto';
import { QueryPcdDto } from './dto/query-pcd.dto';

@ApiTags('PCD')
@ApiBearerAuth()
@Controller('pcd')
export class PcdController {
  constructor(private pcdService: PcdService) {}

  @Post()
  @Roles(Role.ADMINISTRADOR, Role.GESTOR, Role.OPERADOR)
  @ApiOperation({ summary: 'Cadastrar nova PCD' })
  @ApiResponse({ status: 201, description: 'PCD cadastrada com sucesso.' })
  @ApiResponse({ status: 409, description: 'CPF já cadastrado.' })
  async create(@Body() createPcdDto: CreatePcdDto) {
    return this.pcdService.create(createPcdDto);
  }

  @Get()
  @Roles(Role.ADMINISTRADOR, Role.GESTOR, Role.OPERADOR, Role.CONSULTA)
  @ApiOperation({ summary: 'Listar PCDs com filtros e paginação' })
  @ApiResponse({ status: 200, description: 'Lista de PCDs.' })
  async findAll(@Query() query: QueryPcdDto) {
    return this.pcdService.findAll(query);
  }

  @Get(':id')
  @Roles(Role.ADMINISTRADOR, Role.GESTOR, Role.OPERADOR, Role.CONSULTA)
  @ApiOperation({ summary: 'Buscar PCD por ID' })
  @ApiResponse({ status: 200, description: 'PCD encontrada.' })
  @ApiResponse({ status: 404, description: 'PCD não encontrada.' })
  async findOne(@Param('id') id: string) {
    return this.pcdService.findOne(id);
  }

  @Put(':id')
  @Roles(Role.ADMINISTRADOR, Role.GESTOR, Role.OPERADOR)
  @ApiOperation({ summary: 'Atualizar PCD' })
  @ApiResponse({ status: 200, description: 'PCD atualizada com sucesso.' })
  async update(@Param('id') id: string, @Body() updatePcdDto: UpdatePcdDto) {
    return this.pcdService.update(id, updatePcdDto);
  }

  @Delete(':id')
  @Roles(Role.ADMINISTRADOR, Role.GESTOR)
  @ApiOperation({ summary: 'Remover PCD' })
  @ApiResponse({ status: 200, description: 'PCD removida com sucesso.' })
  async remove(@Param('id') id: string) {
    return this.pcdService.remove(id);
  }
}
