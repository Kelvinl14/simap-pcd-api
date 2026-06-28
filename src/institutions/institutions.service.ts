import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { CreateInstitutionDto } from './dto/create-institution.dto';
import { UpdateInstitutionDto } from './dto/update-institution.dto';

@Injectable()
export class InstitutionsService {
  constructor(private prisma: PrismaService) {}

  async create(createInstitutionDto: CreateInstitutionDto) {
    const existing = await this.prisma.institution.findUnique({
      where: { cnpj: createInstitutionDto.cnpj },
    });

    if (existing) {
      throw new ConflictException('CNPJ já cadastrado.');
    }

    const institution = await this.prisma.institution.create({
      data: createInstitutionDto,
    });

    return {
      message: 'Instituição criada com sucesso.',
      data: institution,
    };
  }

  async findAll() {
    const institutions = await this.prisma.institution.findMany({
      orderBy: { name: 'asc' },
      include: { _count: { select: { users: true, pcds: true } } },
    });

    return {
      message: 'Instituições encontradas.',
      data: institutions,
    };
  }

  async findOne(id: string) {
    const institution = await this.prisma.institution.findUnique({
      where: { id },
      include: { _count: { select: { users: true, pcds: true } } },
    });

    if (!institution) {
      throw new NotFoundException('Instituição não encontrada.');
    }

    return {
      message: 'Instituição encontrada.',
      data: institution,
    };
  }

  async update(id: string, updateInstitutionDto: UpdateInstitutionDto) {
    await this.findOne(id);

    if (updateInstitutionDto.cnpj) {
      const existing = await this.prisma.institution.findFirst({
        where: { cnpj: updateInstitutionDto.cnpj, NOT: { id } },
      });
      if (existing) {
        throw new ConflictException('CNPJ já cadastrado.');
      }
    }

    const institution = await this.prisma.institution.update({
      where: { id },
      data: updateInstitutionDto,
    });

    return {
      message: 'Instituição atualizada com sucesso.',
      data: institution,
    };
  }

  async remove(id: string) {
    await this.findOne(id);

    await this.prisma.institution.update({
      where: { id },
      data: { active: false },
    });

    return {
      message: 'Instituição desativada com sucesso.',
      data: null,
    };
  }
}
