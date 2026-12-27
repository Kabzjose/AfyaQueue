import { Body, Controller, Get, Param, ParseUUIDPipe, Patch, Post, Query } from '@nestjs/common';
import { Public, Roles } from '../auth/auth.decorators.js';
import { CreateFacilityDto, FacilitiesQueryDto, UpdateFacilityDto } from './facilities.dto.js';
import { FacilitiesService } from './facilities.service.js';

@Controller('facilities')
export class FacilitiesController {
  constructor(private readonly facilities: FacilitiesService) {}

  @Public()
  @Get()
  findAll(@Query() query: FacilitiesQueryDto) {
    return this.facilities.findAll(query.county);
  }

  @Public()
  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.facilities.findOne(id);
  }

  @Public()
  @Get(':id/staff')
  findStaff(@Param('id', ParseUUIDPipe) id: string) {
    return this.facilities.findStaff(id);
  }

  @Roles('ADMIN')
  @Post()
  create(@Body() dto: CreateFacilityDto) {
    return this.facilities.create(dto);
  }

  @Roles('ADMIN')
  @Patch(':id')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateFacilityDto) {
    return this.facilities.update(id, dto);
  }
}
