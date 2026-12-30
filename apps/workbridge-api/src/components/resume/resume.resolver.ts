import { UseGuards } from "@nestjs/common";
import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";
import { FileUpload, GraphQLUpload } from "graphql-upload";
import { Resume, ResumeInput } from "../../libs/dto/resume/resume";
import { MemberType } from "../../libs/enums/member.enum";
import { savePdf } from "../../libs/utils/upload";
import { AuthMember } from "../auth/decorators/authMember.decorator";
import { Roles } from "../auth/decorators/roles.decorator";
import { AuthGuard } from "../auth/guards/auth.guard";
import { ResumeService } from "./resume.service";

@Resolver()
export class ResumeResolver {
  constructor(private readonly resumeService: ResumeService) {}

  @Roles(MemberType.SEEKER)
  @UseGuards(AuthGuard)
  @Mutation(() => Resume)
  public saveResume(
    @AuthMember("_id") memberId: string,
    @Args("input") input: ResumeInput,
  ): Promise<Resume> {
    return this.resumeService.saveResume(memberId, input);
  }

  @Roles(MemberType.SEEKER)
  @UseGuards(AuthGuard)
  @Query(() => Resume)
  public getMyResume(@AuthMember("_id") memberId: string): Promise<Resume> {
    return this.resumeService.getMyResume(memberId);
  }

  @Roles(MemberType.SEEKER)
  @UseGuards(AuthGuard)
  @Mutation(() => Resume)
  public async uploadResumeFile(
    @AuthMember("_id") memberId: string,
    @Args("file", { type: () => GraphQLUpload }) file: Promise<FileUpload>,
  ): Promise<Resume> {
    await this.resumeService.getMyResume(memberId); // rezyume yo'q bo'lsa fayl saqlanmaydi
    return this.resumeService.setResumeFile(memberId, await savePdf(file));
  }
}
