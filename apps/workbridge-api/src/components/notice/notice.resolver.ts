import { UseGuards } from "@nestjs/common";
import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";
import { Notice, NoticeInput } from "../../libs/dto/notice/notice";
import { MemberType } from "../../libs/enums/member.enum";
import { Roles } from "../auth/decorators/roles.decorator";
import { AuthGuard } from "../auth/guards/auth.guard";
import { NoticeService } from "./notice.service";

@Resolver()
export class NoticeResolver {
  constructor(private readonly noticeService: NoticeService) {}

  @Roles(MemberType.ADMIN)
  @UseGuards(AuthGuard)
  @Mutation(() => Notice)
  public createNotice(@Args("input") input: NoticeInput): Promise<Notice> {
    return this.noticeService.create(input);
  }

  @Query(() => [Notice])
  public getNotices(): Promise<Notice[]> {
    return this.noticeService.getList();
  }
}
