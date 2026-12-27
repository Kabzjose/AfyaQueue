import { IsEnum, IsOptional, IsString, IsUUID, Matches, MaxLength, MinLength } from 'class-validator';
import { Priority, QueueStatus } from '../generated/prisma/client.js';

export class CheckInDto {
  @IsUUID()
  appointmentId: string;

  @IsOptional()
  @IsEnum(Priority)
  priority?: Priority;
}

export class WalkInDto {
  @IsString() @MinLength(2) @MaxLength(100)
  fullName: string;

  @Matches(/^\+254[17]\d{8}$/, { message: 'phone must look like +254712345678' })
  phone: string;

  @IsOptional()
  @IsEnum(Priority)
  priority?: Priority;
}

export class UpdateStatusDto {
  @IsEnum(QueueStatus)
  status: QueueStatus;
}

export class UpdatePriorityDto {
  @IsEnum(Priority)
  priority: Priority;
}