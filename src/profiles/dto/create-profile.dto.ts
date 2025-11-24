import { IsInt, IsNotEmpty, IsOptional, IsString, IsUrl, IsISO8601 } from 'class-validator';

export class CreateProfileDto {
  @IsInt()
  userId: number;

  @IsString()
  @IsNotEmpty()
  fullName: string;

  @IsOptional()
  @IsISO8601()
  birthDate?: string;

  @IsOptional()
  @IsUrl()
  avatarUrl?: string;
}
