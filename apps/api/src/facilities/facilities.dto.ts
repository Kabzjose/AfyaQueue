import { IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class FacilitiesQueryDto {
  @IsOptional()
  @IsString()
  @MaxLength(80)
  county?: string;
}

export class CreateFacilityDto {
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  name: string;

  @IsString()
  @MinLength(2)
  @MaxLength(80)
  county: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  address?: string;
}

export class UpdateFacilityDto {
  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  name?: string;

  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(80)
  county?: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  address?: string;
}
