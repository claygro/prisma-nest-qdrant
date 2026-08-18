import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from "@nestjs/common";
import { CreateAuthDto } from "./dto/create-auth.dto";
import { prisma } from "../config/db.config";
import { JwtService } from "@nestjs/jwt";
import { LoginAuthDto } from "./dto/login-auth.dto";
import argon2 from "argon2";
@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}
  //register user
  async registerUser(createAuthDto: CreateAuthDto) {
    try {
      const { userName, email, password } = createAuthDto;
      //checking email is already exist or not
      const existEmail = await prisma.user.findUnique({
        where: {
          email: email,
        },
      });
      if (existEmail) {
        throw new ConflictException("Email is already taken");
      }
      const hashedPassword = await argon2.hash(password);
      const user = await prisma.user.create({
        data: {
          userName,
          email,
          password: hashedPassword,
        },
      });
      //create jwt payload
      const payload = {
        id: user.id,
        email: user.email,
      };
      //generating token
      const token = await this.jwtService.signAsync(payload);
      return {
        user,
        token,
      };
    } catch (error: unknown) {
      if (error instanceof ConflictException) {
        throw error;
      }
      throw new InternalServerErrorException("Failed to register user");
    }
  }
  // login user
  async signin(loginAuthDto: LoginAuthDto) {
    try {
      const { email, password } = loginAuthDto;
      const user = await prisma.user.findUnique({
        where: {
          email,
        },
      });
      if (!user) {
        return new UnauthorizedException("Invalid email or password");
      }
      const isValidPassword = await argon2.verify(user.password, password);
      if (!isValidPassword) {
        return new UnauthorizedException("Invalid email or password");
      }
      const payload = {
        id: user.id,
        email: user.email,
      };
      const token = await this.jwtService.signAsync(payload);
      return {
        message: "Signin successfully",
        token: token,
      };
    } catch (error: unknown) {
      if (error instanceof ConflictException) {
        throw error;
      }
      throw new InternalServerErrorException("Failed to signin");
    }
  }
}
