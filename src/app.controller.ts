import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';

@Controller()
export class AppController {
  @HttpCode(HttpStatus.OK)
  @Get('health')
  health() {
    return { status: 'Server is running' };
  }
}
