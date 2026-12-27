var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Get, Param, ParseUUIDPipe, Patch, Post, Query } from '@nestjs/common';
import { Public, Roles } from '../auth/auth.decorators.js';
import { CreateFacilityDto, FacilitiesQueryDto, UpdateFacilityDto } from './facilities.dto.js';
import { FacilitiesService } from './facilities.service.js';
let FacilitiesController = class FacilitiesController {
    facilities;
    constructor(facilities) {
        this.facilities = facilities;
    }
    findAll(query) {
        return this.facilities.findAll(query.county);
    }
    findOne(id) {
        return this.facilities.findOne(id);
    }
    findStaff(id) {
        return this.facilities.findStaff(id);
    }
    create(dto) {
        return this.facilities.create(dto);
    }
    update(id, dto) {
        return this.facilities.update(id, dto);
    }
};
__decorate([
    Public(),
    Get(),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [FacilitiesQueryDto]),
    __metadata("design:returntype", void 0)
], FacilitiesController.prototype, "findAll", null);
__decorate([
    Public(),
    Get(':id'),
    __param(0, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FacilitiesController.prototype, "findOne", null);
__decorate([
    Public(),
    Get(':id/staff'),
    __param(0, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FacilitiesController.prototype, "findStaff", null);
__decorate([
    Roles('ADMIN'),
    Post(),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateFacilityDto]),
    __metadata("design:returntype", void 0)
], FacilitiesController.prototype, "create", null);
__decorate([
    Roles('ADMIN'),
    Patch(':id'),
    __param(0, Param('id', ParseUUIDPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, UpdateFacilityDto]),
    __metadata("design:returntype", void 0)
], FacilitiesController.prototype, "update", null);
FacilitiesController = __decorate([
    Controller('facilities'),
    __metadata("design:paramtypes", [FacilitiesService])
], FacilitiesController);
export { FacilitiesController };
//# sourceMappingURL=facilities.controller.js.map