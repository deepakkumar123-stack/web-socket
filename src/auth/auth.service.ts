import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { UserService } from '../user/user.service';
import { LoginAuthDto } from './dto/login-auth.dto';
import { RegisterAuthDto } from './dto/register-auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async login(loginDto: LoginAuthDto) {
    const existUser = await this.usersService.findByEmail(loginDto.email);
    if (!existUser) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(
      loginDto.password,
      existUser.password,
    );
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const payload = { sub: existUser._id, username: existUser.name };
    const token = await this.jwtService.signAsync(payload);

    return { existUser, token };
  }

  async register(registerAuthDto: RegisterAuthDto) {
    const existUser = await this.usersService.findByEmail(
      registerAuthDto.email,
    );
    if (existUser) {
      throw new UnauthorizedException(' credentials already exist');
    }
    const hashPassword = await bcrypt.hash(registerAuthDto.password, 10);

    const newUser = await this.usersService.create({
      ...registerAuthDto,
      password: hashPassword,
    });

    return { user: newUser };
  }
}
