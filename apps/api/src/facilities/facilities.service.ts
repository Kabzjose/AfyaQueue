import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateFacilityDto, UpdateFacilityDto } from './facilities.dto.js';

@Injectable()
export class FacilitiesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(county?: string) {
    const trimmed = county?.trim();
    return this.prisma.facility.findMany({
      where: trimmed ? { county: { contains: trimmed, mode: 'insensitive' } } : undefined,
      orderBy: { name: 'asc' },
    });
  }

  async findOne(id: string) {
    const facility = await this.prisma.facility.findUnique({ where: { id } });
    if (!facility) throw new NotFoundException('Facility not found');
    return facility;
  }

  async findStaff(id: string) {
    await this.findOne(id);
    return this.prisma.staff.findMany({
      where: { facilityId: id, isActive: true },
      select: { id: true, facilityId: true, fullName: true, title: true },
      orderBy: { fullName: 'asc' },
    });
  }

  create(dto: CreateFacilityDto) {
    return this.prisma.facility.create({
      data: {
        name: dto.name.trim(),
        county: dto.county.trim(),
        address: dto.address?.trim() || null,
      },
    });
  }

  async update(id: string, dto: UpdateFacilityDto) {
    await this.findOne(id);
    return this.prisma.facility.update({
      where: { id },
      data: {
        ...(dto.name !== undefined && { name: dto.name.trim() }),
        ...(dto.county !== undefined && { county: dto.county.trim() }),
        ...(dto.address !== undefined && { address: dto.address.trim() || null }),
      },
    });
  }
}
