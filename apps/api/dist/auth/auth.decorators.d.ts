import type { Role } from '../generated/prisma/client.js';
export interface AuthUser {
    sub: string;
    role: Role;
}
export declare const IS_PUBLIC = "isPublic";
export declare const ROLES = "roles";
export declare const Public: () => import("@nestjs/common").CustomDecorator<string>;
export declare const Roles: (...roles: Role[]) => import("@nestjs/common").CustomDecorator<string>;
export declare const CurrentUser: (...dataOrPipes: unknown[]) => ParameterDecorator;
