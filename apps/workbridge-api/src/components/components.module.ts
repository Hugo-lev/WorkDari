import { Module } from "@nestjs/common";
import { AuthModule } from "./auth/auth.module";
import { MemberModule } from "./member/member.module";

// Barcha bo'limlar shu yerda yig'iladi
@Module({
  imports: [AuthModule, MemberModule],
})
export class ComponentsModule {}
