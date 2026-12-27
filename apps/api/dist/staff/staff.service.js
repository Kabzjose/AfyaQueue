var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import * as argon2 from 'argon2';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
let StaffService = class StaffService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async me(userId) {
        const staff = await this.prisma.staff.findUnique({
            where: { userId },
            select: { id: true, facilityId: true, fullName: true, isActive: true },
        });
        if (!staff || !staff.isActive)
            throw new ForbiddenException('Staff profile not active');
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
    async create(dto) {
        const facility = await this.prisma.facility.findUnique({ where: { id: dto.facilityId } });
        if (!facility)
            throw new NotFoundException('Facility not found');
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
        }
        catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
                throw new ConflictException('Phone already registered');
            }
            throw error;
        }
    }
    async update(id, dto) {
        const existing = await this.prisma.staff.findUnique({ where: { id } });
        if (!existing)
            throw new NotFoundException('Staff not found');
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
};
StaffService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], StaffService);
export { StaffService };
//# sourceMappingURL=staff.service.js.map