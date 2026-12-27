var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
export class FacilitiesQueryDto {
    county;
}
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(80),
    __metadata("design:type", String)
], FacilitiesQueryDto.prototype, "county", void 0);
export class CreateFacilityDto {
    name;
    county;
    address;
}
__decorate([
    IsString(),
    MinLength(2),
    MaxLength(120),
    __metadata("design:type", String)
], CreateFacilityDto.prototype, "name", void 0);
__decorate([
    IsString(),
    MinLength(2),
    MaxLength(80),
    __metadata("design:type", String)
], CreateFacilityDto.prototype, "county", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(200),
    __metadata("design:type", String)
], CreateFacilityDto.prototype, "address", void 0);
export class UpdateFacilityDto {
    name;
    county;
    address;
}
__decorate([
    IsOptional(),
    IsString(),
    MinLength(2),
    MaxLength(120),
    __metadata("design:type", String)
], UpdateFacilityDto.prototype, "name", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MinLength(2),
    MaxLength(80),
    __metadata("design:type", String)
], UpdateFacilityDto.prototype, "county", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(200),
    __metadata("design:type", String)
], UpdateFacilityDto.prototype, "address", void 0);
//# sourceMappingURL=facilities.dto.js.map