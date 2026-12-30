import { Controller, Get, Param, Res, UseGuards } from "@nestjs/common";
import { Response } from "express";
import { join } from "path";
import { ParseIdPipe } from "../../libs/pipes/parse-id.pipe";
import { RESUME_DIR } from "../../libs/utils/upload";
import { AuthMember } from "../auth/decorators/authMember.decorator";
import { AuthGuard } from "../auth/guards/auth.guard";
import { ResumeService } from "./resume.service";

// Faylni yuklab olish GraphQL emas, oddiy HTTP orqali
@Controller("resume")
export class ResumeController {
  constructor(private readonly resumeService: ResumeService) {}

  @UseGuards(AuthGuard)
  @Get("file/:resumeId")
  public async download(
    @Param("resumeId", ParseIdPipe) resumeId: string,
    @AuthMember() member: any,
    @Res() res: Response,
  ): Promise<void> {
    const fileName = await this.resumeService.getFileName(resumeId, member);
    res.download(join(RESUME_DIR, fileName), "resume.pdf");
  }
}
