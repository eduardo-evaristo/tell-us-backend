import {
  Body,
  Controller,
  HttpStatus,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterUserDTO } from 'src/users/dto/register-user.dto';
import { LocalAuthGuard } from './guards/local-auth-guard';
import type {
  Request as ExpressRequest,
  Response as ExpressResponse,
} from 'express';
import { User } from 'generated/prisma/client';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() registerUserDTO: RegisterUserDTO) {
    // register user
    await this.authService.registerUser(registerUserDTO);
  }

  @UseGuards(LocalAuthGuard)
  @Post('login')
  login(@Req() req: ExpressRequest, @Res() res: ExpressResponse) {
    const accessToken = this.authService.login(
      req.user as Omit<User, 'password'>,
    );

    return res
      .cookie('access_token', accessToken, {
        maxAge: 1000000,
        httpOnly: true,
        secure: false,
        sameSite: 'lax',
      })
      .sendStatus(HttpStatus.OK);
  }

  // @UseGuards(LocalAuthGuard)
  // @Post('logout')
  // logout(@Request() req: ExpressRequest) {
  //   return req.logout();
  // }
}
