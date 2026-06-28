import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateInstitutionDto {
  @ApiProperty({ example: 'APAE Municipal', description: 'Nome da instituição' })
  @IsNotEmpty({ message: 'O nome é obrigatório.' })
  @IsString()
  name: string;

  @ApiProperty({ example: '12.345.678/0001-99', description: 'CNPJ da instituição' })
  @IsNotEmpty({ message: 'O CNPJ é obrigatório.' })
  @IsString()
  cnpj: string;

  @ApiPropertyOptional({ example: '(11) 3456-7890' })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiPropertyOptional({ example: 'contato@apae.org.br' })
  @IsOptional()
  @IsEmail({}, { message: 'E-mail inválido.' })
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

  @ApiPropertyOptional({ example: 'Maria Souza', description: 'Responsável pela instituição' })
  @IsOptional()
  @IsString()
  responsible?: string;
}
