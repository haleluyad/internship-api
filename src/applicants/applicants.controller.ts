import { Body, Controller,Delete, Get , Param,Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApplicantsService } from './applicants.service';
import { CreateApplicantDto } from './dto/create-applicant.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UpdateApplicantDto } from './dto/update-applicant.dto';
import { UpdateStatusDto } from './dto/update-status.dto';
import { UpdateNotesDto } from './dto/update-notes.dto';
import { ApiBearerAuth,   ApiResponse,ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';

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
  @ApiResponse({
  status: 201,
  description: 'Applicant created successfully',
})
  create(@Body() createApplicantDto: CreateApplicantDto) {
    return this.applicantsService.create(createApplicantDto);
  }
  @UseGuards(JwtAuthGuard)
@Get()
@ApiOperation({
  summary: 'Get all active applicants',
})
@ApiResponse({
  status: 200,
  description: 'List of active applicants',
})
@ApiQuery({
  name: 'page',
  required: false,
  description: 'Page number',
  example: 1,
})
@ApiQuery({
  name: 'limit',
  required: false,
  description: 'Number of applicants per page',
  example: 10,
})
@ApiQuery({
  name: 'search',
  required: false,
  description: 'Search by applicant name or email',
})
@ApiQuery({
  name: 'status',
  required: false,
  description: 'Filter by application status',
})
@ApiQuery({
  name: 'track',
  required: false,
  description: 'Filter by internship track',
})
@ApiQuery({
  name: 'sortBy',
  required: false,
  description: 'Field to sort applicants by',
  example: 'createdAt',
})
@ApiQuery({
  name: 'order',
  required: false,
  description: 'Sorting order (asc or desc)',
  example: 'desc',
})
findAll(
  @Query('page') page = '1',
  @Query('limit') limit = '10',
   @Query('search') search?: string,
   @Query('status') status?: string,
  @Query('track') track?: string,
  @Query('sortBy') sortBy?: string,
  @Query('order') order?: string,
)

{
  return this.applicantsService.findAll(
    Number(page),
    Number(limit),
    search,
    status,
    track,
     sortBy,
  order,
  );
}
@UseGuards(JwtAuthGuard)
@Get(':id')
@ApiOperation({
  summary: 'Get an applicant by ID',
})
@ApiResponse({
  status: 200,
  description: 'Applicant found successfully',
})

findOne(@Param('id') id: string) {
  return this.applicantsService.findOne(Number(id));
}
@UseGuards(JwtAuthGuard)
@Patch(':id/status')
@ApiOperation({
  summary: 'Update applicant status',
})
@ApiResponse({
  status: 200,
  description: 'Applicant status updated successfully',
})
updateStatus(
  @Param('id') id: string,
  @Body() updateStatusDto: UpdateStatusDto,
) {
  return this.applicantsService.updateStatus(
    Number(id),
    updateStatusDto.status,
  );
}
@UseGuards(JwtAuthGuard)
@Delete(':id')
@ApiOperation({
  summary: 'Soft delete an applicant',
})
@ApiResponse({
  status: 200,
  description: 'Applicant soft deleted successfully',
})
remove(@Param('id') id: string) {
  return this.applicantsService.remove(Number(id));
}
@UseGuards(JwtAuthGuard)
@Patch(':id/notes')
@ApiOperation({
  summary: 'Update applicant internal notes',
})
@ApiResponse({
  status: 200,
  description: 'Applicant notes updated successfully',
})
updateNotes(
  @Param('id') id: string,
  @Body() updateNotesDto: UpdateNotesDto,
) {
  return this.applicantsService.updateNotes(
    Number(id),
    updateNotesDto.notes,
  );
}
}
