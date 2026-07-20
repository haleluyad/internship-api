import { Body, Controller,Delete, Get , Param,Patch, Post, UseGuards } from '@nestjs/common';
import { ApplicantsService } from './applicants.service';
import { CreateApplicantDto } from './dto/create-applicant.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UpdateApplicantDto } from './dto/update-applicant.dto';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('Applicants')
@ApiBearerAuth()
@Controller('applicants')
export class ApplicantsController {
  constructor(
    private applicantsService: ApplicantsService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  @ApiOperation({
  summary: 'Create a new internship applicant',
})
  create(@Body() createApplicantDto: CreateApplicantDto) {
    return this.applicantsService.create(createApplicantDto);
  }
  @UseGuards(JwtAuthGuard)
@Get()
@ApiOperation({
  summary: 'Get all active applicants',
})
findAll() {
  return this.applicantsService.findAll();
}
@UseGuards(JwtAuthGuard)
@Get(':id')
@ApiOperation({
  summary: 'Get an applicant by ID',
})
findOne(@Param('id') id: string) {
  return this.applicantsService.findOne(Number(id));
}
@UseGuards(JwtAuthGuard)
@Patch(':id')
@ApiOperation({
  summary: 'Update an applicant',
})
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
@ApiOperation({
  summary: 'Soft delete an applicant',
})
remove(@Param('id') id: string) {
  return this.applicantsService.remove(Number(id));
}
}
