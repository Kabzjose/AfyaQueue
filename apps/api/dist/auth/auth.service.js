var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
let AuthService = class AuthService {
    prisma;
    jwt;
    constructor(prisma, jwt) {
        this.prisma = prisma;
        this.jwt = jwt;
    }
    async register({ fullName, phone, email, password }) {
        const passwordHash = await argon2.hash(password);
        try {
            const user = await this.prisma.user.create({
                data: {
                    phone,
                    email: email?.toLowerCase(),
                    passwordHash,
                    patient: { create: { fullName, phone } },
                },
            });
            return this.sign(user.id, user.role);
        }
        catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
                throw new ConflictException('Phone or email already registered');
            }
            throw error;
        }
    }
    async login({ phone, password }) {
        const user = await this.prisma.user.findUnique({
            where: { phone },
            include: { staff: true },
        });
        const valid = user && (await argon2.verify(user.passwordHash, password));
        if (!valid || user.staff?.isActive === false) {
            throw new UnauthorizedException('Invalid phone or password');
        }
        return this.sign(user.id, user.role);
    }
    async sign(sub, role) {
        return { accessToken: await this.jwt.signAsync({ sub, role }) };
    }
};
AuthService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        JwtService])
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map