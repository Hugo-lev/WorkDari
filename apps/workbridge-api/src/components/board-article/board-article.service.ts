import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import {
  ArticleInput,
  BoardArticle,
  BoardArticles,
} from "../../libs/dto/board-article/board-article";
import { PageInput } from "../../libs/dto/common/common";
import { TargetGroup } from "../../libs/enums/group.enum";
import { MemberType } from "../../libs/enums/member.enum";
import { LikeService } from "../like/like.service";

@Injectable()
export class BoardArticleService {
  constructor(
    @InjectModel("BoardArticle") private readonly articleModel: Model<any>,
    private readonly likeService: LikeService,
  ) {}

  public async create(
    memberId: string,
    input: ArticleInput,
  ): Promise<BoardArticle> {
    const result = await this.articleModel.create({ ...input, memberId });
    return result.toObject() as any;
  }

  public async getList({ page, limit }: PageInput): Promise<BoardArticles> {
    const [list, total] = await Promise.all([
      this.articleModel
        .find()
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean<BoardArticle[]>(),
      this.articleModel.countDocuments(),
    ]);
    return { list, total };
  }

  public async like(
    memberId: string,
    articleId: string,
  ): Promise<BoardArticle> {
    if (!(await this.articleModel.exists({ _id: articleId })))
      throw new NotFoundException("Maqola topilmadi");
    const diff = await this.likeService.toggle(
      memberId,
      articleId,
      TargetGroup.ARTICLE,
    );
    const result = await this.articleModel
      .findByIdAndUpdate(
        articleId,
        { $inc: { articleLikes: diff } },
        { new: true },
      )
      .lean<BoardArticle>();
    return result as BoardArticle;
  }

  // O'z maqolasini muallif, istalganini admin o'chiradi
  public async remove(member: any, articleId: string): Promise<boolean> {
    const match =
      member.memberType === MemberType.ADMIN
        ? { _id: articleId }
        : { _id: articleId, memberId: member._id };
    const removed = await this.articleModel.findOneAndDelete(match);
    if (!removed) throw new NotFoundException("Maqola topilmadi");
    return true;
  }
}
