import { PassportStrategy } from '@nestjs/passport';
import { Request } from 'express';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { jwtConstants } from '../constants';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';

function extractFromCookie(req: Request): any {
  console.log(req.cookies);
  return req?.cookies?.access_token || null;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly usersService: UsersService) {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([extractFromCookie]),
      secretOrKey: jwtConstants.secret,
    });
  }

  async validate(
    payload: {
      username: string;
      sub: string;
      iat: number;
      exp: number;
    } | null,
  ) {
    // Do we have an ID to work with?
    if (!payload?.sub) return new UnauthorizedException();

    // Does user exist
    const user = await this.usersService.findOneById(payload.sub);
    if (!user) return new UnauthorizedException();

    return user;
  }
}
