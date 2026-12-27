var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsEnum, IsOptional, IsString, IsUUID, Matches, MaxLength, MinLength } from 'class-validator';
import { Priority, QueueStatus } from '../generated/prisma/client.js';
export class CheckInDto {
    appointmentId;
    priority;
}
__decorate([
    IsUUID(),
    __metadata("design:type", String)
], CheckInDto.prototype, "appointmentId", void 0);
__decorate([
    IsOptional(),
    IsEnum(Priority),
    __metadata("design:type", String)
], CheckInDto.prototype, "priority", void 0);
export class WalkInDto {
    fullName;
    phone;
    priority;
}
__decorate([
    IsString(),
    MinLength(2),
    MaxLength(100),
    __metadata("design:type", String)
], WalkInDto.prototype, "fullName", void 0);
__decorate([
    Matches(/^\+254[17]\d{8}$/, { message: 'phone must look like +254712345678' }),
    __metadata("design:type", String)
], WalkInDto.prototype, "phone", void 0);
__decorate([
    IsOptional(),
    IsEnum(Priority),
    __metadata("design:type", String)
], WalkInDto.prototype, "priority", void 0);
export class UpdateStatusDto {
    status;
}
__decorate([
    IsEnum(QueueStatus),
    __metadata("design:type", String)
], UpdateStatusDto.prototype, "status", void 0);
export class UpdatePriorityDto {
    priority;
}
__decorate([
    IsEnum(Priority),
    __metadata("design:type", String)
], UpdatePriorityDto.prototype, "priority", void 0);
//# sourceMappingURL=queue.dto.js.map