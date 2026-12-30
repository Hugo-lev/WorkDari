import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import ApplicationSchema from "../../schemas/Application.model";
import ResumeSchema from "../../schemas/Resume.model";
import { ResumeController } from "./resume.controller";
import { ResumeResolver } from "./resume.resolver";
import { ResumeService } from "./resume.service";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: "Resume", schema: ResumeSchema },
      { name: "Application", schema: ApplicationSchema },
    ]),
  ],
  controllers: [ResumeController],
  providers: [ResumeResolver, ResumeService],
  exports: [ResumeService],
})
export class ResumeModule {}
