import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CreateUserDTO } from './dto/create-user.dto';
import { User } from 'generated/prisma/client';

@Injectable()
export class UsersService {
  constructor(private readonly prismaService: PrismaService) {}

  async createUser(user: CreateUserDTO): Promise<Omit<User, 'password'>> {
    const createdUser = await this.prismaService.user.create({ data: user });
    const { password, ...userWithoutPassword } = createdUser;
    return userWithoutPassword;
  }

  async findOneByEmail(userEmail: string): Promise<User | null> {
    const user = await this.prismaService.user.findUnique({
      where: { email: userEmail },
    });

    return user;
  }

  async findSafeUserByEmail(
    userEmail: string,
  ): Promise<Omit<User, 'password'> | null> {
    const user = await this.prismaService.user.findUnique({
      where: { email: userEmail },
      omit: { password: true },
    });

    return user;
  }

  async findAll(): Promise<Omit<User, 'password'>[]> {
    return this.prismaService.user.findMany({ omit: { password: true } });
  }

  async findOneById(userId: string): Promise<Omit<User, 'password'> | null> {
    return this.prismaService.user.findUnique({
      where: { id: userId },
      omit: { password: true },
    });
  }
}
