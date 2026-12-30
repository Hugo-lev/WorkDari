import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import ApplicationSchema from "../../schemas/Application.model";
import JobSchema from "../../schemas/Job.model";
import ResumeSchema from "../../schemas/Resume.model";
import { ApplicationResolver } from "./application.resolver";
import { ApplicationService } from "./application.service";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: "Application", schema: ApplicationSchema },
      { name: "Job", schema: JobSchema },
      { name: "Resume", schema: ResumeSchema },
    ]),
  ],
  providers: [ApplicationResolver, ApplicationService],
})
export class ApplicationModule {}
