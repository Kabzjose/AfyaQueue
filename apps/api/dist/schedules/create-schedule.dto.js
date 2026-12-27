var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsInt, Max, Min } from 'class-validator';
export class CreateScheduleDto {
    weekday;
    startMinute;
    endMinute;
    slotMinutes;
}
__decorate([
    IsInt(),
    Min(0),
    Max(6),
    __metadata("design:type", Number)
], CreateScheduleDto.prototype, "weekday", void 0);
__decorate([
    IsInt(),
    Min(0),
    Max(1439),
    __metadata("design:type", Number)
], CreateScheduleDto.prototype, "startMinute", void 0);
__decorate([
    IsInt(),
    Min(1),
    Max(1440),
    __metadata("design:type", Number)
], CreateScheduleDto.prototype, "endMinute", void 0);
__decorate([
    IsInt(),
    Min(5),
    Max(120),
    __metadata("design:type", Number)
], CreateScheduleDto.prototype, "slotMinutes", void 0);
//# sourceMappingURL=create-schedule.dto.js.map