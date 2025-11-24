import { IsOptional, IsString, IsUrl, IsISO8601 } from 'class-validator';

export class UpdateProfileDto {
  @IsOptional()
  @IsString()
  fullName?: string;

  @IsOptional()
  @IsISO8601()
  birthDate?: string;

  @IsOptional()
  @IsUrl()
  avatarUrl?: string;
}
