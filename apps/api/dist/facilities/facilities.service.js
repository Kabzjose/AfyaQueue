var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
let FacilitiesService = class FacilitiesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    findAll(county) {
        const trimmed = county?.trim();
        return this.prisma.facility.findMany({
            where: trimmed ? { county: { contains: trimmed, mode: 'insensitive' } } : undefined,
            orderBy: { name: 'asc' },
        });
    }
    async findOne(id) {
        const facility = await this.prisma.facility.findUnique({ where: { id } });
        if (!facility)
            throw new NotFoundException('Facility not found');
        return facility;
    }
    async findStaff(id) {
        await this.findOne(id);
        return this.prisma.staff.findMany({
            where: { facilityId: id, isActive: true },
            select: { id: true, facilityId: true, fullName: true, title: true },
            orderBy: { fullName: 'asc' },
        });
    }
    create(dto) {
        return this.prisma.facility.create({
            data: {
                name: dto.name.trim(),
                county: dto.county.trim(),
                address: dto.address?.trim() || null,
            },
        });
    }
    async update(id, dto) {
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
};
FacilitiesService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], FacilitiesService);
export { FacilitiesService };
//# sourceMappingURL=facilities.service.js.map