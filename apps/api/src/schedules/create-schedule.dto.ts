import { IsInt, Max, Min } from 'class-validator';

export class CreateScheduleDto {
  @IsInt() @Min(0) @Max(6)
  weekday: number; // 0 = Sunday

  @IsInt() @Min(0) @Max(1439)
  startMinute: number; // Nairobi time, 480 = 08:00

  @IsInt() @Min(1) @Max(1440)
  endMinute: number;

  @IsInt() @Min(5) @Max(120)
  slotMinutes: number;
}