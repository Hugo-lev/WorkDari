import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Comment, CommentInput } from "../../libs/dto/comment/comment";

@Injectable()
export class CommentService {
  constructor(
    @InjectModel("Comment") private readonly commentModel: Model<any>,
    @InjectModel("BoardArticle") private readonly articleModel: Model<any>,
  ) {}

  public async create(memberId: string, input: CommentInput): Promise<Comment> {
    // Izohlar sonini oshiradi va maqola borligini ham tekshiradi
    const article = await this.articleModel.findByIdAndUpdate(input.articleId, {
      $inc: { articleComments: 1 },
    });
    if (!article) throw new NotFoundException("Maqola topilmadi");
    const result = await this.commentModel.create({ ...input, memberId });
    return result.toObject() as any;
  }

  public getByArticle(articleId: string): Promise<Comment[]> {
    return this.commentModel
      .find({ articleId })
      .sort({ createdAt: 1 })
      .limit(100)
      .lean<Comment[]>() as any;
  }
}
