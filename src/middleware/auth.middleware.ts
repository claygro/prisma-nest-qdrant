import { Injectable, NestMiddleware } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Response, Request, NextFunction } from "express";

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(private readonly jwtService: JwtService) {}
  use(req: Request, res: Response, next: NextFunction) {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({
        message: "Unauthorizided, please loggedin first",
      });
    }
    const payload = this.jwtService.verify(token);
    req.user = payload;
    next();
  }
}
