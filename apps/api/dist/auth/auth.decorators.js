import { createParamDecorator, SetMetadata } from '@nestjs/common';
export const IS_PUBLIC = 'isPublic';
export const ROLES = 'roles';
export const Public = () => SetMetadata(IS_PUBLIC, true);
export const Roles = (...roles) => SetMetadata(ROLES, roles);
export const CurrentUser = createParamDecorator((_data, ctx) => ctx.switchToHttp().getRequest().user);
//# sourceMappingURL=auth.decorators.js.map