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
        user: {
            phone: string;
        };
        facility: {
            name: string;
            county: string;
        };
        fullName: string;
        id: string;
        facilityId: string;
        title: string | null;
        isActive: boolean;
    }[]>;
    create(dto: CreateStaffDto): Promise<{
        user: {
            phone: string;
        };
        facility: {
            name: string;
            county: string;
        };
        fullName: string;
        id: string;
        facilityId: string;
        title: string | null;
        isActive: boolean;
    } | null>;
    update(id: string, dto: UpdateStaffDto): Promise<{
        user: {
            phone: string;
        };
        facility: {
            name: string;
            county: string;
        };
        fullName: string;
        id: string;
        facilityId: string;
        title: string | null;
        isActive: boolean;
    }>;
}
