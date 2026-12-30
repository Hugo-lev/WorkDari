import { UseGuards } from "@nestjs/common";
import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";
import { Job, JobInput, Jobs, JobSearch } from "../../libs/dto/job/job";
import { MemberType } from "../../libs/enums/member.enum";
import { ParseIdPipe } from "../../libs/pipes/parse-id.pipe";
import { AuthMember } from "../auth/decorators/authMember.decorator";
import { Roles } from "../auth/decorators/roles.decorator";
import { AuthGuard } from "../auth/guards/auth.guard";
import { JobService } from "./job.service";

@Resolver()
export class JobResolver {
  constructor(private readonly jobService: JobService) {}

  @Roles(MemberType.EMPLOYER)
  @UseGuards(AuthGuard)
  @Mutation(() => Job)
  public createJob(
    @AuthMember("_id") memberId: string,
    @Args("input") input: JobInput,
  ): Promise<Job> {
    return this.jobService.createJob(memberId, input);
  }

  @Roles(MemberType.EMPLOYER)
  @UseGuards(AuthGuard)
  @Mutation(() => Job)
  public closeJob(
    @AuthMember("_id") memberId: string,
    @Args("jobId", ParseIdPipe) jobId: string,
  ): Promise<Job> {
    return this.jobService.closeJob(memberId, jobId);
  }

  @Query(() => Job)
  public getJob(@Args("jobId", ParseIdPipe) jobId: string): Promise<Job> {
    return this.jobService.getJob(jobId);
  }

  @Query(() => Jobs)
  public getJobs(@Args("input") input: JobSearch): Promise<Jobs> {
    return this.jobService.getJobs(input);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => Job)
  public viewJob(
    @AuthMember("_id") memberId: string,
    @Args("jobId", ParseIdPipe) jobId: string,
  ): Promise<Job> {
    return this.jobService.viewJob(memberId, jobId);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => Job)
  public likeJob(
    @AuthMember("_id") memberId: string,
    @Args("jobId", ParseIdPipe) jobId: string,
  ): Promise<Job> {
    return this.jobService.likeJob(memberId, jobId);
  }
}
