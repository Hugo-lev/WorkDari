import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import BoardArticleSchema from "../../schemas/BoardArticle.model";
import CommentSchema from "../../schemas/Comment.model";
import { CommentResolver } from "./comment.resolver";
import { CommentService } from "./comment.service";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: "Comment", schema: CommentSchema },
      { name: "BoardArticle", schema: BoardArticleSchema },
    ]),
  ],
  providers: [CommentResolver, CommentService],
})
export class CommentModule {}
