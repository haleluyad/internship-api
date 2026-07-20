import { Body, Controller, Post } from '@nestjs/common';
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
      return {
        message: 'Invalid email or password',
      };
    }

   return this.authService.login(admin);
  }
}