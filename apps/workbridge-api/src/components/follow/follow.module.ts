import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import CompanySchema from "../../schemas/Company.model";
import FollowSchema from "../../schemas/Follow.model";
import { FollowResolver } from "./follow.resolver";
import { FollowService } from "./follow.service";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: "Follow", schema: FollowSchema },
      { name: "Company", schema: CompanySchema },
    ]),
  ],
  providers: [FollowResolver, FollowService],
})
export class FollowModule {}
