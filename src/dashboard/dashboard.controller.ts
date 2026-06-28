import { Controller, Get } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { Roles } from '../common/decorators/roles.decorator';
import { DashboardService } from './dashboard.service';

@ApiTags('Dashboard')
@ApiBearerAuth()
@Controller('dashboard')
@Roles(Role.ADMINISTRADOR, Role.GESTOR, Role.OPERADOR, Role.CONSULTA)
export class DashboardController {
  constructor(private dashboardService: DashboardService) {}

  @Get('summary')
  @ApiOperation({ summary: 'Resumo geral do dashboard' })
  @ApiResponse({ status: 200, description: 'Totais gerais.' })
  async getSummary() {
    return this.dashboardService.getSummary();
  }

  @Get('by-disability')
  @ApiOperation({ summary: 'Total por tipo de deficiência' })
  @ApiResponse({ status: 200, description: 'Agrupamento por deficiência.' })
  async getByDisability() {
    return this.dashboardService.getByDisability();
  }

  @Get('by-city')
  @ApiOperation({ summary: 'Total por município' })
  @ApiResponse({ status: 200, description: 'Agrupamento por cidade.' })
  async getByCity() {
    return this.dashboardService.getByCity();
  }

  @Get('by-institution')
  @ApiOperation({ summary: 'Total por instituição' })
  @ApiResponse({ status: 200, description: 'Agrupamento por instituição.' })
  async getByInstitution() {
    return this.dashboardService.getByInstitution();
  }

  @Get('recent')
  @ApiOperation({ summary: 'Últimos 5 cadastros' })
  @ApiResponse({ status: 200, description: 'Cadastros recentes.' })
  async getRecent() {
    return this.dashboardService.getRecent();
  }
}
