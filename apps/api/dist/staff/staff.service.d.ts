import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateStaffDto, UpdateStaffDto } from './staff.dto.js';
export declare class StaffService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    me(userId: string): Promise<{
        id: string;
        facilityId: string;
        fullName: string;
    }>;
    findAll(): Prisma.PrismaPromise<{
        id: string;
        fullName: string;
        facilityId: string;
        title: string | null;
        isActive: boolean;
        user: {
            phone: string;
        };
        facility: {
            name: string;
            county: string;
        };
    }[]>;
    create(dto: CreateStaffDto): Promise<{
        id: string;
        fullName: string;
        facilityId: string;
        title: string | null;
        isActive: boolean;
        user: {
            phone: string;
        };
        facility: {
            name: string;
            county: string;
        };
    } | null>;
    update(id: string, dto: UpdateStaffDto): Promise<{
        id: string;
        fullName: string;
        facilityId: string;
        title: string | null;
        isActive: boolean;
        user: {
            phone: string;
        };
        facility: {
            name: string;
            county: string;
        };
    }>;
}
