import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CreateRecommendationDTO } from './dto/create-recommendation.dto';

@Injectable()
export class RecommendationsService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(
    createRecommendationDTO: CreateRecommendationDTO,
    userId: string,
  ) {
    await this.prismaService.recommendation.create({
      data: { ...createRecommendationDTO, userId },
    });
  }

  findAll() {
    return this.prismaService.recommendation.findMany();
  }
}
