import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';
import { Prisma, Role } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { LoginDto } from './login.dto.js';
import { RegisterDto } from './register.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  async register({ fullName, phone, email, password }: RegisterDto) {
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
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
        throw new ConflictException('Phone or email already registered');
      }
      throw error;
    }
  }

  async login({ phone, password }: LoginDto) {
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

  private async sign(sub: string, role: Role) {
    return { accessToken: await this.jwt.signAsync({ sub, role }) };
  }
}