import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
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
 async findAll(
  page: number,
  limit: number,
  search?: string,
  status?: string,
  track?: string,
  sortBy?: string,
  order?: string,
) {

  const skip = (page - 1) * limit;

  const where = {
  deletedAt: null,

  ...(search && {
    OR: [
      {
        name: {
          contains: search,
        },
      },
      {
        email: {
          contains: search,
        },
      },
    ],
  }),

  ...(status && {
    status: status,
  }),

  ...(track && {
    track: track,
  }),
};
const orderBy = {
  [sortBy || 'createdAt']: order === 'asc' ? 'asc' : 'desc',
};

  const applicants = await this.prisma.applicant.findMany({
    where,
    skip,
    take: limit,
    orderBy, 
    
  });


  const total = await this.prisma.applicant.count({
    where,
  });


  return {
    data: applicants,
    page,
    limit,
    total,
  };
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
async updateStatus(
  id: number,
  status: string,
) {

  const applicant = await this.prisma.applicant.findUnique({
    where: {
      id,
    },
  });

  if (!applicant) {
  throw new NotFoundException('Applicant not found');
}


  // Business rule:
  // Rejected cannot go directly to Accepted
 if (
  applicant.status === 'Rejected' &&
  status === 'Accepted'
) {
  throw new BadRequestException(
    'Applicant cannot move directly from Rejected to Accepted',
  );
}


  return this.prisma.applicant.update({
    where: {
      id,
    },
    data: {
      status,
    },
  });

}
async updateNotes(
  id: number,
  notes: string,
) {

  const applicant = await this.prisma.applicant.findUnique({
    where: {
      id,
    },
  });

  if (!applicant) {
    throw new NotFoundException('Applicant not found');
  }


  return this.prisma.applicant.update({
    where: {
      id,
    },
    data: {
      notes,
    },
  });

}
}
