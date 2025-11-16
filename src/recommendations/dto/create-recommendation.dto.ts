import { IsNotEmpty, IsString } from 'class-validator';

export class CreateRecommendationDTO {
  @IsString()
  @IsNotEmpty()
  videoId: string;

  @IsString()
  @IsNotEmpty()
  note: string;
}
