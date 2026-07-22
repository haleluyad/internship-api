import { IsEnum } from 'class-validator';

export enum ApplicantStatus {
  Pending = 'Pending',
  Shortlisted = 'Shortlisted',
  Accepted = 'Accepted',
  Rejected = 'Rejected',
}

export class UpdateStatusDto {

  @IsEnum(ApplicantStatus)
  status!: ApplicantStatus;

}