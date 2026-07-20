import { Body, Controller,Delete, Get , Param,Patch, Post, UseGuards } from '@nestjs/common';
import { ApplicantsService } from './applicants.service';
import { CreateApplicantDto } from './dto/create-applicant.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UpdateApplicantDto } from './dto/update-applicant.dto';

@Controller('applicants')
export class ApplicantsController {
  constructor(
    private applicantsService: ApplicantsService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() createApplicantDto: CreateApplicantDto) {
    return this.applicantsService.create(createApplicantDto);
  }
  @UseGuards(JwtAuthGuard)
@Get()
findAll() {
  return this.applicantsService.findAll();
}
@UseGuards(JwtAuthGuard)
@Get(':id')
findOne(@Param('id') id: string) {
  return this.applicantsService.findOne(Number(id));
}
@UseGuards(JwtAuthGuard)
@Patch(':id')
update(
  @Param('id') id: string,
  @Body() updateApplicantDto: UpdateApplicantDto,
) {
  return this.applicantsService.update(
    Number(id),
    updateApplicantDto,
  );
}
@UseGuards(JwtAuthGuard)
@Delete(':id')
remove(@Param('id') id: string) {
  return this.applicantsService.remove(Number(id));
}
}
