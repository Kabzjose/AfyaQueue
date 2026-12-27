var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsISO8601, IsUUID, Matches } from 'class-validator';
export class DateQueryDto {
    date;
}
__decorate([
    Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'date must be YYYY-MM-DD' }),
    IsISO8601({ strict: true }),
    __metadata("design:type", String)
], DateQueryDto.prototype, "date", void 0);
export class SlotsQueryDto extends DateQueryDto {
    staffId;
}
__decorate([
    IsUUID(),
    __metadata("design:type", String)
], SlotsQueryDto.prototype, "staffId", void 0);
export class BookAppointmentDto {
    staffId;
    startsAt;
}
__decorate([
    IsUUID(),
    __metadata("design:type", String)
], BookAppointmentDto.prototype, "staffId", void 0);
__decorate([
    IsISO8601({ strict: true }),
    Matches(/(Z|[+-]\d{2}:\d{2})$/, { message: 'startsAt must include a timezone' }),
    __metadata("design:type", String)
], BookAppointmentDto.prototype, "startsAt", void 0);
//# sourceMappingURL=appointment.dto.js.map