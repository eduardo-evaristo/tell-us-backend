import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { RegisterUserDTO } from 'src/users/dto/register-user.dto';
import { UsersService } from 'src/users/users.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { User } from 'generated/prisma/client';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async registerUser(registerUserDTO: RegisterUserDTO) {
    // Check if user already exists
    console.log('Register DTO:', registerUserDTO);
    const userEmail = registerUserDTO.email;
    const user = await this.usersService.findSafeUserByEmail(userEmail);
    if (user) return new HttpException('Shit', HttpStatus.BAD_REQUEST);

    // Check if passwords match
    const password = registerUserDTO.password;
    const confirmPassword = registerUserDTO.confirmPassword;

    if (password !== confirmPassword)
      return new HttpException('Shit', HttpStatus.BAD_REQUEST);

    // Hash that bitch up
    const rounds = 15;
    const hashedPassword = await bcrypt.hash(password, rounds);

    // Create user
    // Strip them shits
    const {
      password: _password,
      confirmPassword: _confirmPassword,
      ...toBeCreatedUser
    } = registerUserDTO;

    // Create the mf
    await this.usersService.createUser({
      ...toBeCreatedUser,
      password: hashedPassword,
    });

    // Return something
    return { status: 200, message: "You've been registered successfully" };
  }

  async validateUser(email: string, password: string) {
    const user = await this.usersService.findOneByEmail(email);
    if (!user) return null;

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) return null;

    const { password: _password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  login(user: Omit<User, 'password'>) {
    const payload = { username: user.username, sub: user.id };
    return this.jwtService.sign(payload);
  }
}
