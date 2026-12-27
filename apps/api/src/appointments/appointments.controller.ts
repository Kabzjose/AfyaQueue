import { Body, Controller, Get, Param, ParseUUIDPipe, Patch, Post, Query } from '@nestjs/common';
import { CurrentUser, Roles } from '../auth/auth.decorators.js';
import type { AuthUser } from '../auth/auth.decorators.js';
import { BookAppointmentDto, DateQueryDto, SlotsQueryDto } from './appointment.dto.js';
import { AppointmentsService } from './appointments.service.js';

@Controller('appointments')
export class AppointmentsController {
  constructor(private readonly appointments: AppointmentsService) {}

  @Get('slots')
  slots(@Query() query: SlotsQueryDto) {
    return this.appointments.freeSlots(query.staffId, query.date);
  }

  @Roles('PATIENT')
  @Post()
  book(@CurrentUser() user: AuthUser, @Body() dto: BookAppointmentDto) {
    return this.appointments.book(user.sub, dto);
  }

  @Roles('PATIENT')
  @Get('mine')
  history(@CurrentUser() user: AuthUser) {
    return this.appointments.history(user.sub);
  }

  @Roles('STAFF')
  @Get()
  forDay(@CurrentUser() user: AuthUser, @Query() query: DateQueryDto) {
    return this.appointments.forFacilityDay(user.sub, query.date);
  }

  @Patch(':id/cancel')
  cancel(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: AuthUser) {
    return this.appointments.cancel(id, user);
  }
}