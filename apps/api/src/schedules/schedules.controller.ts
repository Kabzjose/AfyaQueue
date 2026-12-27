import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Post } from '@nestjs/common';
import { CurrentUser, Roles } from '../auth/auth.decorators.js';
import type { AuthUser } from '../auth/auth.decorators.js';
import { CreateScheduleDto } from './create-schedule.dto.js';
import { SchedulesService } from './schedules.service.js';

@Controller()
export class SchedulesController {
  constructor(private readonly schedules: SchedulesService) {}

  @Get('staff/:staffId/schedules')
  findForStaff(@Param('staffId', ParseUUIDPipe) staffId: string) {
    return this.schedules.findForStaff(staffId);
  }

  @Roles('STAFF', 'ADMIN')
  @Post('staff/:staffId/schedules')
  create(
    @Param('staffId', ParseUUIDPipe) staffId: string,
    @Body() dto: CreateScheduleDto,
    @CurrentUser() user: AuthUser,
  ) {
    return this.schedules.create(staffId, dto, user);
  }

  @Roles('STAFF', 'ADMIN')
  @Delete('schedules/:id')
  remove(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: AuthUser) {
    return this.schedules.remove(id, user);
  }
}