import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../database/prisma.service';
import { CreatePcdDto } from './dto/create-pcd.dto';
import { UpdatePcdDto } from './dto/update-pcd.dto';
import { QueryPcdDto } from './dto/query-pcd.dto';

@Injectable()
export class PcdService {
  constructor(private prisma: PrismaService) {}

  async create(createPcdDto: CreatePcdDto) {
    const existing = await this.prisma.pcd.findUnique({
      where: { cpf: createPcdDto.cpf },
    });

    if (existing) {
      throw new ConflictException('CPF já cadastrado.');
    }

    const { disabilities, birthDate, ...pcdData } = createPcdDto;

    const pcd = await this.prisma.pcd.create({
      data: {
        ...pcdData,
        birthDate: birthDate ? new Date(birthDate) : null,
        disabilities: {
          create: disabilities,
        },
      },
      include: {
        disabilities: true,
        institution: true,
      },
    });

    return {
      message: 'PCD cadastrada com sucesso.',
      data: pcd,
    };
  }

  async findAll(query: QueryPcdDto) {
    const { search, institutionId, disabilityType, city, page = 1, limit = 10 } = query;

    const where: Prisma.PcdWhereInput = {};

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { cpf: { contains: search } },
      ];
    }

    if (institutionId) {
      where.institutionId = institutionId;
    }

    if (disabilityType) {
      where.disabilities = {
        some: { type: disabilityType },
      };
    }

    if (city) {
      where.city = { contains: city, mode: 'insensitive' };
    }

    const [pcds, total] = await Promise.all([
      this.prisma.pcd.findMany({
        where,
        include: {
          disabilities: true,
          institution: true,
        },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.pcd.count({ where }),
    ]);

    return {
      message: 'Registros encontrados.',
      data: pcds,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const pcd = await this.prisma.pcd.findUnique({
      where: { id },
      include: {
        disabilities: true,
        institution: true,
      },
    });

    if (!pcd) {
      throw new NotFoundException('PCD não encontrada.');
    }

    return {
      message: 'PCD encontrada.',
      data: pcd,
    };
  }

  async update(id: string, updatePcdDto: UpdatePcdDto) {
    await this.findOne(id);

    if (updatePcdDto.cpf) {
      const existing = await this.prisma.pcd.findFirst({
        where: { cpf: updatePcdDto.cpf, NOT: { id } },
      });
      if (existing) {
        throw new ConflictException('CPF já cadastrado.');
      }
    }

    const { disabilities, birthDate, ...pcdData } = updatePcdDto;

    const updateData: any = {
      ...pcdData,
    };

    if (birthDate !== undefined) {
      updateData.birthDate = birthDate ? new Date(birthDate) : null;
    }

    // Se disabilities foi enviado, deletar as antigas e criar novas
    if (disabilities) {
      await this.prisma.disability.deleteMany({ where: { pcdId: id } });
      updateData.disabilities = { create: disabilities };
    }

    const pcd = await this.prisma.pcd.update({
      where: { id },
      data: updateData,
      include: {
        disabilities: true,
        institution: true,
      },
    });

    return {
      message: 'PCD atualizada com sucesso.',
      data: pcd,
    };
  }

  async remove(id: string) {
    await this.findOne(id);

    await this.prisma.pcd.delete({ where: { id } });

    return {
      message: 'PCD removida com sucesso.',
      data: null,
    };
  }
}
