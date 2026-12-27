import { Body, Controller, Get, Param, ParseUUIDPipe, Patch, Post } from '@nestjs/common';
import { CurrentUser, Roles } from '../auth/auth.decorators.js';
import type { AuthUser } from '../auth/auth.decorators.js';
import { CheckInDto, UpdatePriorityDto, UpdateStatusDto, WalkInDto } from './queue.dto.js';
import { QueueService } from './queue.service.js';

@Roles('STAFF')
@Controller('queue')
export class QueueController {
  constructor(private readonly queue: QueueService) {}

  @Get()
  list(@CurrentUser() user: AuthUser) {
    return this.queue.list(user.sub);
  }

  @Roles('PATIENT') // overrides the class rule
  @Get('mine')
  mine(@CurrentUser() user: AuthUser) {
    return this.queue.mine(user.sub);
  }

  @Post('check-in')
  checkIn(@CurrentUser() user: AuthUser, @Body() dto: CheckInDto) {
    return this.queue.checkIn(user.sub, dto);
  }

  @Post('walk-in')
  walkIn(@CurrentUser() user: AuthUser, @Body() dto: WalkInDto) {
    return this.queue.walkIn(user.sub, dto);
  }

  @Post('call-next')
  callNext(@CurrentUser() user: AuthUser) {
    return this.queue.callNext(user.sub);
  }

  @Patch(':id/status')
  setStatus(
    @CurrentUser() user: AuthUser,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateStatusDto,
  ) {
    return this.queue.setStatus(user.sub, id, dto.status);
  }

  @Patch(':id/priority')
  setPriority(
    @CurrentUser() user: AuthUser,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdatePriorityDto,
  ) {
    return this.queue.setPriority(user.sub, id, dto.priority);
  }
}