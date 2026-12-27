import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service.js';
import { LoginDto } from './login.dto.js';
import { RegisterDto } from './register.dto.js';
export declare class AuthService {
    private readonly prisma;
    private readonly jwt;
    constructor(prisma: PrismaService, jwt: JwtService);
    register({ fullName, phone, email, password }: RegisterDto): Promise<{
        accessToken: string;
    }>;
    login({ phone, password }: LoginDto): Promise<{
        accessToken: string;
    }>;
    private sign;
}
