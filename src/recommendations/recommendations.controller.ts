import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { CreateRecommendationDTO } from './dto/create-recommendation.dto';
import type { Request } from 'express';
import { RecommendationsService } from './recommendations.service';
import { AuthGuard } from '@nestjs/passport';
import { User } from 'generated/prisma/client';

@Controller('recommendations')
export class RecommendationsController {
  constructor(
    private readonly recommendationsService: RecommendationsService,
  ) {}
  @Post()
  @UseGuards(AuthGuard('jwt'))
  async create(
    @Req() req: Request,
    @Body() createRecommendationDTO: CreateRecommendationDTO,
  ) {
    const user = req.user as Omit<User, 'password'>;
    const userId = user.id;

    return await this.recommendationsService.create(
      createRecommendationDTO,
      userId,
    );
  }

  @Get()
  // @UseGuards(AuthGuard('jwt'))
  findAll() {
    return this.recommendationsService.findAll();
  }
}
