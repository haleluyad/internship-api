import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getDashboardStats() {
    const totalApplicants = await this.prisma.applicant.count({
      where: {
        deletedAt: null,
      },
    });

    const pending = await this.prisma.applicant.count({
      where: {
        status: 'Pending',
        deletedAt: null,
      },
    });

    const shortlisted = await this.prisma.applicant.count({
      where: {
        status: 'Shortlisted',
        deletedAt: null,
      },
    });

    const accepted = await this.prisma.applicant.count({
      where: {
        status: 'Accepted',
        deletedAt: null,
      },
    });

    const rejected = await this.prisma.applicant.count({
      where: {
        status: 'Rejected',
        deletedAt: null,
      },
    });

    return {
      totalApplicants,
      pending,
      shortlisted,
      accepted,
      rejected,
    };
  }
}