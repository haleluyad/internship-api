import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateApplicantDto } from './dto/create-applicant.dto';
import { UpdateApplicantDto } from './dto/update-applicant.dto';

@Injectable()
export class ApplicantsService {
  constructor(private prisma: PrismaService) {}

  async create(createApplicantDto: CreateApplicantDto) {
    return this.prisma.applicant.create({
      data: createApplicantDto,
    });
  }
  async findAll() {
  return this.prisma.applicant.findMany({
    where: {
      deletedAt: null,
    },
  });
}
async findOne(id: number) {
  return this.prisma.applicant.findFirst({
    where: {
      id,
      deletedAt: null,
    },
  });
}
async update(id: number, updateApplicantDto: UpdateApplicantDto) {
  return this.prisma.applicant.update({
    where: {
      id,
    },
    data: updateApplicantDto,
  });
}
async remove(id: number) {
  return this.prisma.applicant.update({
    where: {
      id,
    },
    data: {
      deletedAt: new Date(),
    },
  });
}
}
