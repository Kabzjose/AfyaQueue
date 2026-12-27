import { PrismaService } from '../prisma/prisma.service.js';
import { CreateFacilityDto, UpdateFacilityDto } from './facilities.dto.js';
export declare class FacilitiesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(county?: string): import("../generated/prisma/internal/prismaNamespace.js").PrismaPromise<{
        id: string;
        name: string;
        county: string;
        address: string | null;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        name: string;
        county: string;
        address: string | null;
    }>;
    findStaff(id: string): Promise<{
        id: string;
        fullName: string;
        facilityId: string;
        title: string | null;
    }[]>;
    create(dto: CreateFacilityDto): import("../generated/prisma/models.js").Prisma__FacilityClient<{
        id: string;
        name: string;
        county: string;
        address: string | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: import("../generated/prisma/internal/prismaNamespace.js").GlobalOmitConfig | undefined;
    }>;
    update(id: string, dto: UpdateFacilityDto): Promise<{
        id: string;
        name: string;
        county: string;
        address: string | null;
    }>;
}
