import type { AuthUser } from '../auth/auth.decorators.js';
import { CreateStaffDto, UpdateStaffDto } from './staff.dto.js';
import { StaffService } from './staff.service.js';
export declare class StaffController {
    private readonly staff;
    constructor(staff: StaffService);
    me(user: AuthUser): Promise<{
        id: string;
        facilityId: string;
        fullName: string;
    }>;
    findAll(): import("../generated/prisma/internal/prismaNamespace.js").PrismaPromise<{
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
