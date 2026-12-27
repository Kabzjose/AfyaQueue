import { IsBoolean, IsOptional, IsString, IsUUID, Matches, MaxLength, MinLength } from 'class-validator';

export class CreateStaffDto {
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  fullName: string;

  @Matches(/^\+254[17]\d{8}$/, { message: 'phone must look like +254712345678' })
  phone: string;

  @IsString()
  @MinLength(8)
  @MaxLength(128)
  password: string;

  @IsUUID()
  facilityId: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  title?: string;
}

export class UpdateStaffDto {
  @IsOptional()
  @IsString()
  @MaxLength(100)
  title?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
