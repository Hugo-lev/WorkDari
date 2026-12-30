import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import JobSchema from "../../schemas/job.model";
import { CompanyModule } from "../company/company.module";
import { JobResolver } from "./job.resolver";
import { JobService } from "./job.service";

@Module({
  imports: [
    MongooseModule.forFeature([{ name: "Job", schema: JobSchema }]),
    CompanyModule,
  ],
  providers: [JobResolver, JobService],
  exports: [JobService, MongooseModule],
})
export class JobModule {}
