import { Global, Module } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtModule } from "@nestjs/jwt";
import { MongooseModule } from "@nestjs/mongoose";
import MemberSchema from "../../schemas/Member.model";
import { AuthService } from "./auth.service";
import { AuthGuard } from "./guards/auth.guard";

// @Global: boshqa modullar import qilmasdan AuthService dan foydalanadi
@Global()
@Module({
  imports: [
    MongooseModule.forFeature([{ name: "Member", schema: MemberSchema }]),
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.getOrThrow<string>("JWT_SECRET"),
        signOptions: { expiresIn: "7d" },
      }),
    }),
  ],
  providers: [AuthService, AuthGuard],
  // MongooseModule ham export qilinadi: guard boshqa modullarda Member modelini topishi uchun
  exports: [AuthService, AuthGuard, MongooseModule],
})
export class AuthModule {}
