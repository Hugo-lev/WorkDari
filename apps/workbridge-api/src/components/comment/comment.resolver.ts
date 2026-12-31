import { UseGuards } from "@nestjs/common";
import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";
import { Comment, CommentInput } from "../../libs/dto/comment/comment";
import { ParseIdPipe } from "../../libs/pipes/parse-id.pipe";
import { AuthMember } from "../auth/decorators/authMember.decorator";
import { AuthGuard } from "../auth/guards/auth.guard";
import { CommentService } from "./comment.service";

@Resolver()
export class CommentResolver {
  constructor(private readonly commentService: CommentService) {}

  @UseGuards(AuthGuard)
  @Mutation(() => Comment)
  public createComment(
    @AuthMember("_id") memberId: string,
    @Args("input") input: CommentInput,
  ): Promise<Comment> {
    return this.commentService.create(memberId, input);
  }

  @Query(() => [Comment])
  public getComments(
    @Args("articleId", ParseIdPipe) articleId: string,
  ): Promise<Comment[]> {
    return this.commentService.getByArticle(articleId);
  }
}
