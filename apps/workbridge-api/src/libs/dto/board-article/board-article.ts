import { Field, ID, InputType, Int, ObjectType } from "@nestjs/graphql";
import { Length } from "class-validator";

@InputType()
export class ArticleInput {
  @Length(3, 150) @Field(() => String) articleTitle: string;
  @Length(3, 10000) @Field(() => String) articleContent: string;
}

@ObjectType()
export class BoardArticle {
  @Field(() => ID) _id: string;
  @Field(() => ID) memberId: string;
  @Field(() => String) articleTitle: string;
  @Field(() => String) articleContent: string;
  @Field(() => Int) articleLikes: number;
  @Field(() => Int) articleComments: number;
  @Field(() => Date) createdAt: Date;
}

@ObjectType()
export class BoardArticles {
  @Field(() => [BoardArticle]) list: BoardArticle[];
  @Field(() => Int) total: number;
}
