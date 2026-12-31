import { Module } from "@nestjs/common";
import { AuthModule } from "./auth/auth.module";
import { MemberModule } from "./member/member.module";
import { CompanyModule } from "./company/company.module";
import { JobModule } from "./job/job.module";
import { ResumeModule } from "./resume/resume.module";
import { ApplicationModule } from "./application/application.module";
import { LikeModule } from "./like/like.module";
import { ViewModule } from "./view/view.module";
import { FollowModule } from "./follow/follow.module";
import { BoardArticleModule } from "./board-article/board-article.module";
import { CommentModule } from "./comment/comment.module";
import { NoticeModule } from "./notice/notice.module";

// Barcha bo'limlar shu yerda yig'iladi
@Module({
  imports: [
    AuthModule,
    MemberModule,
    CompanyModule,
    JobModule,
    ResumeModule,
    ApplicationModule,
    LikeModule,
    ViewModule,
    FollowModule,
    BoardArticleModule,
    CommentModule,
    NoticeModule,
  ],
})
export class ComponentsModule {}
