import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getSummary() {
    const [totalPcds, totalInstitutions, totalUsers, newThisMonth] = await Promise.all([
      this.prisma.pcd.count(),
      this.prisma.institution.count({ where: { active: true } }),
      this.prisma.user.count({ where: { active: true } }),
      this.prisma.pcd.count({
        where: {
          createdAt: {
            gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
          },
        },
      }),
    ]);

    return {
      message: 'Resumo do dashboard.',
      data: {
        totalPcds,
        totalInstitutions,
        totalUsers,
        newThisMonth,
      },
    };
  }

  async getByDisability() {
    const disabilities = await this.prisma.disability.groupBy({
      by: ['type'],
      _count: { type: true },
      orderBy: { _count: { type: 'desc' } },
    });

    const data = disabilities.map((d) => ({
      type: d.type,
      count: d._count.type,
    }));

    return {
      message: 'Total por tipo de deficiência.',
      data,
    };
  }

  async getByCity() {
    const cities = await this.prisma.pcd.groupBy({
      by: ['city'],
      _count: { city: true },
      orderBy: { _count: { city: 'desc' } },
      take: 10,
    });

    const data = cities.map((c) => ({
      city: c.city,
      count: c._count.city,
    }));

    return {
      message: 'Total por município.',
      data,
    };
  }

  async getByInstitution() {
    const institutions = await this.prisma.institution.findMany({
      where: { active: true },
      select: {
        id: true,
        name: true,
        _count: { select: { pcds: true } },
      },
      orderBy: { name: 'asc' },
    });

    const data = institutions.map((i) => ({
      id: i.id,
      name: i.name,
      count: i._count.pcds,
    }));

    return {
      message: 'Total por instituição.',
      data,
    };
  }

  async getRecent() {
    const pcds = await this.prisma.pcd.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: {
        disabilities: true,
        institution: true,
      },
    });

    return {
      message: 'Últimos cadastros.',
      data: pcds,
    };
  }
}
