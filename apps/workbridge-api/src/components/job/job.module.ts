import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import JobSchema from "../../schemas/job.model";
import { CompanyModule } from "../company/company.module";
import { LikeModule } from "../like/like.module";
import { ViewModule } from "../view/view.module";
import { JobResolver } from "./job.resolver";
import { JobService } from "./job.service";

@Module({
  imports: [
    MongooseModule.forFeature([{ name: "Job", schema: JobSchema }]),
    CompanyModule,
    LikeModule,
    ViewModule,
  ],
  providers: [JobResolver, JobService],
  exports: [JobService, MongooseModule],
})
export class JobModule {}
