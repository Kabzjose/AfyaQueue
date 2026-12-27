import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import * as argon2 from 'argon2';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateStaffDto, UpdateStaffDto } from './staff.dto.js';

@Injectable()
export class StaffService {
  constructor(private readonly prisma: PrismaService) {}

  async me(userId: string) {
    const staff = await this.prisma.staff.findUnique({
      where: { userId },
      select: { id: true, facilityId: true, fullName: true, isActive: true },
    });
    if (!staff || !staff.isActive) throw new ForbiddenException('Staff profile not active');
    return { id: staff.id, facilityId: staff.facilityId, fullName: staff.fullName };
  }

  findAll() {
    return this.prisma.staff.findMany({
      select: {
        id: true,
        facilityId: true,
        fullName: true,
        title: true,
        isActive: true,
        facility: { select: { name: true, county: true } },
        user: { select: { phone: true } },
      },
      orderBy: { fullName: 'asc' },
    });
  }

  async create(dto: CreateStaffDto) {
    const facility = await this.prisma.facility.findUnique({ where: { id: dto.facilityId } });
    if (!facility) throw new NotFoundException('Facility not found');

    const passwordHash = await argon2.hash(dto.password);
    try {
      const user = await this.prisma.user.create({
        data: {
          phone: dto.phone,
          passwordHash,
          role: 'STAFF',
          staff: {
            create: {
              fullName: dto.fullName.trim(),
              facilityId: dto.facilityId,
              title: dto.title?.trim() || null,
            },
          },
        },
        select: {
          staff: {
            select: {
              id: true,
              facilityId: true,
              fullName: true,
              title: true,
              isActive: true,
              facility: { select: { name: true, county: true } },
              user: { select: { phone: true } },
            },
          },
        },
      });
      return user.staff;
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
        throw new ConflictException('Phone already registered');
      }
      throw error;
    }
  }

  async update(id: string, dto: UpdateStaffDto) {
    const existing = await this.prisma.staff.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Staff not found');

    return this.prisma.staff.update({
      where: { id },
      data: {
        ...(dto.title !== undefined && { title: dto.title.trim() || null }),
        ...(dto.isActive !== undefined && { isActive: dto.isActive }),
      },
      select: {
        id: true,
        facilityId: true,
        fullName: true,
        title: true,
        isActive: true,
        facility: { select: { name: true, county: true } },
        user: { select: { phone: true } },
      },
    });
  }
}
