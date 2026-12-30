import { UseGuards } from "@nestjs/common";
import { Args, Mutation, Resolver } from "@nestjs/graphql";
import { ParseIdPipe } from "../../libs/pipes/parse-id.pipe";
import { AuthMember } from "../auth/decorators/authMember.decorator";
import { AuthGuard } from "../auth/guards/auth.guard";
import { FollowService } from "./follow.service";

@Resolver()
export class FollowResolver {
  constructor(private readonly followService: FollowService) {}

  @UseGuards(AuthGuard)
  @Mutation(() => Boolean)
  public toggleFollow(
    @AuthMember("_id") memberId: string,
    @Args("companyId", ParseIdPipe) companyId: string,
  ): Promise<boolean> {
    return this.followService.toggleFollow(memberId, companyId);
  }
}
