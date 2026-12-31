import { UseGuards } from "@nestjs/common";
import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";
import {
  ArticleInput,
  BoardArticle,
  BoardArticles,
} from "../../libs/dto/board-article/board-article";
import { PageInput } from "../../libs/dto/common/common";
import { ParseIdPipe } from "../../libs/pipes/parse-id.pipe";
import { AuthMember } from "../auth/decorators/authMember.decorator";
import { AuthGuard } from "../auth/guards/auth.guard";
import { BoardArticleService } from "./board-article.service";

@Resolver()
export class BoardArticleResolver {
  constructor(private readonly articleService: BoardArticleService) {}

  @UseGuards(AuthGuard)
  @Mutation(() => BoardArticle)
  public createArticle(
    @AuthMember("_id") memberId: string,
    @Args("input") input: ArticleInput,
  ): Promise<BoardArticle> {
    return this.articleService.create(memberId, input);
  }

  @Query(() => BoardArticles)
  public getArticles(@Args("input") input: PageInput): Promise<BoardArticles> {
    return this.articleService.getList(input);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => BoardArticle)
  public likeArticle(
    @AuthMember("_id") memberId: string,
    @Args("articleId", ParseIdPipe) articleId: string,
  ): Promise<BoardArticle> {
    return this.articleService.like(memberId, articleId);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => Boolean)
  public removeArticle(
    @AuthMember() member: any,
    @Args("articleId", ParseIdPipe) articleId: string,
  ): Promise<boolean> {
    return this.articleService.remove(member, articleId);
  }
}
