import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {

  constructor(
    private authService: AuthService,
  ) {}

  @Post('login')
  async login(@Body() loginDto: LoginDto) {

    console.log('loginDto =', loginDto);

    const admin = await this.authService.validateUser(
      loginDto.email,
      loginDto.password,
    );

    if (!admin) {
      return {
        message: 'Invalid email or password',
      };
    }

   return this.authService.login(admin);
  }
}