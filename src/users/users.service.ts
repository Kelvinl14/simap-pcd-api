import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../database/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto) {
    const existingUser = await this.prisma.user.findUnique({
      where: { email: createUserDto.email },
    });

    if (existingUser) {
      throw new ConflictException('E-mail já cadastrado.');
    }

    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

    const user = await this.prisma.user.create({
      data: {
        ...createUserDto,
        password: hashedPassword,
      },
      include: { institution: true },
    });

    const { password, ...result } = user;
    return {
      message: 'Usuário criado com sucesso.',
      data: result,
    };
  }

  async findAll() {
    const users = await this.prisma.user.findMany({
      include: { institution: true },
      orderBy: { createdAt: 'desc' },
    });

    const result = users.map(({ password, ...user }) => user);
    return {
      message: 'Usuários encontrados.',
      data: result,
    };
  }

  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: { institution: true },
    });

    if (!user) {
      throw new NotFoundException('Usuário não encontrado.');
    }

    const { password, ...result } = user;
    return {
      message: 'Usuário encontrado.',
      data: result,
    };
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    await this.findOne(id);

    if (updateUserDto.email) {
      const existing = await this.prisma.user.findFirst({
        where: { email: updateUserDto.email, NOT: { id } },
      });
      if (existing) {
        throw new ConflictException('E-mail já cadastrado.');
      }
    }

    if (updateUserDto.password) {
      updateUserDto.password = await bcrypt.hash(updateUserDto.password, 10);
    }

    const user = await this.prisma.user.update({
      where: { id },
      data: updateUserDto,
      include: { institution: true },
    });

    const { password, ...result } = user;
    return {
      message: 'Usuário atualizado com sucesso.',
      data: result,
    };
  }

  async remove(id: string) {
    await this.findOne(id);

    await this.prisma.user.update({
      where: { id },
      data: { active: false },
    });

    return {
      message: 'Usuário desativado com sucesso.',
      data: null,
    };
  }
}
