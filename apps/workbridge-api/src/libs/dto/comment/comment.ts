import { Field, ID, InputType, ObjectType } from "@nestjs/graphql";
import { IsMongoId, Length } from "class-validator";

@InputType()
export class CommentInput {
  @IsMongoId() @Field(() => String) articleId: string;
  @Length(1, 1000) @Field(() => String) commentContent: string;
}

@ObjectType()
export class Comment {
  @Field(() => ID) _id: string;
  @Field(() => ID) memberId: string;
  @Field(() => ID) articleId: string;
  @Field(() => String) commentContent: string;
  @Field(() => Date) createdAt: Date;
}
