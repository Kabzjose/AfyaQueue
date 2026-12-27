import { IsISO8601, IsUUID, Matches } from 'class-validator';

export class DateQueryDto {
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'date must be YYYY-MM-DD' })
  @IsISO8601({ strict: true })
  date: string;
}

export class SlotsQueryDto extends DateQueryDto {
  @IsUUID()
  staffId: string;
}

export class BookAppointmentDto {
  @IsUUID()
  staffId: string;

  @IsISO8601({ strict: true })
  @Matches(/(Z|[+-]\d{2}:\d{2})$/, { message: 'startsAt must include a timezone' })
  startsAt: string;
}