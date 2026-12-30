import { UseGuards } from "@nestjs/common";
import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";
import {
  Application,
  Applications,
  ApplyInput,
} from "../../libs/dto/application/application";
import { PageInput } from "../../libs/dto/common/common";
import { Resume } from "../../libs/dto/resume/resume";
import { ApplicationStatus } from "../../libs/enums/application.enum";
import { MemberType } from "../../libs/enums/member.enum";
import { ParseIdPipe } from "../../libs/pipes/parse-id.pipe";
import { AuthMember } from "../auth/decorators/authMember.decorator";
import { Roles } from "../auth/decorators/roles.decorator";
import { AuthGuard } from "../auth/guards/auth.guard";
import { ApplicationService } from "./application.service";

@Resolver()
export class ApplicationResolver {
  constructor(private readonly applicationService: ApplicationService) {}

  @Roles(MemberType.SEEKER)
  @UseGuards(AuthGuard)
  @Mutation(() => Application)
  public apply(
    @AuthMember("_id") memberId: string,
    @Args("input") input: ApplyInput,
  ): Promise<Application> {
    return this.applicationService.apply(memberId, input);
  }

  @Roles(MemberType.SEEKER)
  @UseGuards(AuthGuard)
  @Mutation(() => Application)
  public withdrawApplication(
    @AuthMember("_id") memberId: string,
    @Args("applicationId", ParseIdPipe) applicationId: string,
  ): Promise<Application> {
    return this.applicationService.withdraw(memberId, applicationId);
  }

  @Roles(MemberType.SEEKER)
  @UseGuards(AuthGuard)
  @Query(() => Applications)
  public getMyApplications(
    @AuthMember("_id") memberId: string,
    @Args("input") input: PageInput,
  ): Promise<Applications> {
    return this.applicationService.getMyApplications(memberId, input);
  }

  @Roles(MemberType.EMPLOYER)
  @UseGuards(AuthGuard)
  @Query(() => Applications)
  public getJobApplications(
    @AuthMember("_id") memberId: string,
    @Args("jobId", ParseIdPipe) jobId: string,
    @Args("input") input: PageInput,
  ): Promise<Applications> {
    return this.applicationService.getJobApplications(memberId, jobId, input);
  }

  @Roles(MemberType.EMPLOYER)
  @UseGuards(AuthGuard)
  @Query(() => Resume)
  public getApplicantResume(
    @AuthMember("_id") memberId: string,
    @Args("applicationId", ParseIdPipe) applicationId: string,
  ): Promise<Resume> {
    return this.applicationService.getApplicantResume(memberId, applicationId);
  }

  @Roles(MemberType.EMPLOYER)
  @UseGuards(AuthGuard)
  @Mutation(() => Application)
  public updateApplicationStatus(
    @AuthMember("_id") memberId: string,
    @Args("applicationId", ParseIdPipe) applicationId: string,
    @Args("status", { type: () => ApplicationStatus })
    status: ApplicationStatus,
  ): Promise<Application> {
    return this.applicationService.updateStatus(
      memberId,
      applicationId,
      status,
    );
  }
}
