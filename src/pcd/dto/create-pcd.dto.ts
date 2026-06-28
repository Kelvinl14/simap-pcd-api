import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  ValidateNested,
} from 'class-validator';
import { DisabilityDegree, DisabilityType, Sex } from '@prisma/client';

export class CreateDisabilityDto {
  @ApiProperty({ enum: DisabilityType, example: DisabilityType.FISICA })
  @IsEnum(DisabilityType, { message: 'Tipo de deficiência inválido.' })
  type: DisabilityType;

  @ApiPropertyOptional({ enum: DisabilityDegree, example: DisabilityDegree.MODERADO })
  @IsOptional()
  @IsEnum(DisabilityDegree, { message: 'Grau de deficiência inválido.' })
  degree?: DisabilityDegree;

  @ApiPropertyOptional({ example: 'G80.0', description: 'Código CID-10' })
  @IsOptional()
  @IsString()
  cid?: string;

  @ApiPropertyOptional({ example: 'Paralisia cerebral espástica' })
  @IsOptional()
  @IsString()
  description?: string;
}

export class CreatePcdDto {
  @ApiProperty({ example: 'Maria Silva Santos', description: 'Nome completo' })
  @IsNotEmpty({ message: 'O nome é obrigatório.' })
  @IsString()
  name: string;

  @ApiProperty({ example: '12345678900', description: 'CPF (apenas números)' })
  @IsNotEmpty({ message: 'O CPF é obrigatório.' })
  @IsString()
  cpf: string;

  @ApiPropertyOptional({ example: '898000000000000', description: 'Cartão Nacional de Saúde' })
  @IsOptional()
  @IsString()
  cns?: string;

  @ApiPropertyOptional({ example: '1990-05-15', description: 'Data de nascimento' })
  @IsOptional()
  @IsString()
  birthDate?: string;

  @ApiPropertyOptional({ enum: Sex, example: Sex.FEMININO })
  @IsOptional()
  @IsEnum(Sex, { message: 'Sexo inválido.' })
  sex?: Sex;

  @ApiPropertyOptional({ example: '(11) 98765-4321' })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiPropertyOptional({ example: 'maria@email.com' })
  @IsOptional()
  @IsString()
  email?: string;

  @ApiPropertyOptional({ example: '01001-000' })
  @IsOptional()
  @IsString()
  zipCode?: string;

  @ApiPropertyOptional({ example: 'Rua das Flores' })
  @IsOptional()
  @IsString()
  street?: string;

  @ApiPropertyOptional({ example: '123' })
  @IsOptional()
  @IsString()
  number?: string;

  @ApiPropertyOptional({ example: 'Centro' })
  @IsOptional()
  @IsString()
  neighborhood?: string;

  @ApiProperty({ example: 'São Paulo', description: 'Cidade' })
  @IsNotEmpty({ message: 'A cidade é obrigatória.' })
  @IsString()
  city: string;

  @ApiProperty({ example: 'SP', description: 'Estado (UF)' })
  @IsNotEmpty({ message: 'O estado é obrigatório.' })
  @IsString()
  state: string;

  @ApiPropertyOptional({ description: 'ID da instituição responsável' })
  @IsOptional()
  @IsUUID('4', { message: 'ID da instituição inválido.' })
  institutionId?: string;

  @ApiPropertyOptional({ example: 'Necessita de acompanhamento mensal.' })
  @IsOptional()
  @IsString()
  observations?: string;

  @ApiProperty({ type: [CreateDisabilityDto], description: 'Lista de deficiências' })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateDisabilityDto)
  disabilities: CreateDisabilityDto[];
}
