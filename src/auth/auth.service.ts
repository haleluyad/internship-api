import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
  private prisma: PrismaService,
  private jwtService: JwtService,
) {}

  async validateUser(email: string, password: string) {

    const admin = await this.prisma.admin.findUnique({
      where: { email },
    });

    if (!admin) {
      return null;
    }

    const passwordMatch = await bcrypt.compare(
      password,
      admin.password,
    );

    if (!passwordMatch) {
      return null;
    }

    return admin;
  }
  async login(admin: any) {
    const payload = {
      sub: admin.id,
      email: admin.email,
    };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }

}
