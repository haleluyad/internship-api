import {
  Body,
  Controller,
  Post,
  Get,
  Req,
  UseGuards,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtAuthGuard } from './jwt-auth.guard';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {

  constructor(
    private authService: AuthService,
  ) {}

  @Post('login')
  @ApiOperation({
  summary: 'Admin login and receive JWT token',
})
  async login(@Body() loginDto: LoginDto) {
    const admin = await this.authService.validateUser(
      loginDto.email,
      loginDto.password,
    );

    if (!admin) {
  throw new UnauthorizedException(
    'Invalid email or password',
  );
}

   return this.authService.login(admin);
  }
  @UseGuards(JwtAuthGuard)
@ApiBearerAuth()
@Get('me')
@ApiOperation({
  summary: 'Get current authenticated admin',
})
me(@Req() req: any) {
  return req.user;
}
}