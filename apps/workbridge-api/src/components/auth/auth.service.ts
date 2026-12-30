import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from "bcryptjs";

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  // Parolni qaytarib o'qib bo'lmaydigan ko'rinishga (hash) aylantiradi
  public hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 10);
  }

  public comparePassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }

  // Token ichiga faqat foydalanuvchi id si yoziladi
  public createToken(memberId: string): Promise<string> {
    return this.jwtService.signAsync({ sub: memberId });
  }

  public async verifyToken(token: string): Promise<string> {
    const payload = await this.jwtService.verifyAsync<{ sub: string }>(token);
    return payload.sub;
  }
}
