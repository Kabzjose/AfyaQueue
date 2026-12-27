import { CreateFacilityDto, FacilitiesQueryDto, UpdateFacilityDto } from './facilities.dto.js';
import { FacilitiesService } from './facilities.service.js';
export declare class FacilitiesController {
    private readonly facilities;
    constructor(facilities: FacilitiesService);
    findAll(query: FacilitiesQueryDto): import("../generated/prisma/internal/prismaNamespace.js").PrismaPromise<{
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
