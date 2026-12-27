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
