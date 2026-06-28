import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  MinLength,
} from 'class-validator';
import { Role } from '@prisma/client';

export class CreateUserDto {
  @ApiProperty({ example: 'João Silva', description: 'Nome completo do usuário' })
  @IsNotEmpty({ message: 'O nome é obrigatório.' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'joao@simap.gov.br', description: 'E-mail do usuário' })
  @IsEmail({}, { message: 'E-mail inválido.' })
  @IsNotEmpty({ message: 'O e-mail é obrigatório.' })
  email: string;

  @ApiProperty({ example: 'senha123', description: 'Senha do usuário' })
  @IsNotEmpty({ message: 'A senha é obrigatória.' })
  @MinLength(6, { message: 'A senha deve ter no mínimo 6 caracteres.' })
  password: string;

  @ApiProperty({ enum: Role, example: Role.OPERADOR, description: 'Cargo do usuário' })
  @IsEnum(Role, { message: 'Cargo inválido.' })
  role: Role;

  @ApiPropertyOptional({ description: 'ID da instituição vinculada' })
  @IsOptional()
  @IsUUID('4', { message: 'ID da instituição inválido.' })
  institutionId?: string;
}
