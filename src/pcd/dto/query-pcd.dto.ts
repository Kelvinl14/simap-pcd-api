import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, IsNumberString } from 'class-validator';
import { DisabilityType } from '@prisma/client';
import { Type } from 'class-transformer';

export class QueryPcdDto {
  @ApiPropertyOptional({ description: 'Buscar por nome ou CPF' })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({ description: 'Filtrar por instituição' })
  @IsOptional()
  @IsString()
  institutionId?: string;

  @ApiPropertyOptional({ enum: DisabilityType, description: 'Filtrar por tipo de deficiência' })
  @IsOptional()
  @IsEnum(DisabilityType, { message: 'Tipo de deficiência inválido.' })
  disabilityType?: DisabilityType;

  @ApiPropertyOptional({ description: 'Filtrar por cidade' })
  @IsOptional()
  @IsString()
  city?: string;

  @ApiPropertyOptional({ default: 1, description: 'Página' })
  @IsOptional()
  @Type(() => Number)
  page?: number = 1;

  @ApiPropertyOptional({ default: 10, description: 'Itens por página' })
  @IsOptional()
  @Type(() => Number)
  limit?: number = 10;
}
