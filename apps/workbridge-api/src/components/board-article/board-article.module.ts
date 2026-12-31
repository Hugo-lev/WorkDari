import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import BoardArticleSchema from "../../schemas/BoardArticle.model";
import { LikeModule } from "../like/like.module";
import { BoardArticleResolver } from "./board-article.resolver";
import { BoardArticleService } from "./board-article.service";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: "BoardArticle", schema: BoardArticleSchema },
    ]),
    LikeModule,
  ],
  providers: [BoardArticleResolver, BoardArticleService],
})
export class BoardArticleModule {}
