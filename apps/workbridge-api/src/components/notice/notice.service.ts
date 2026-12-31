import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Notice, NoticeInput } from "../../libs/dto/notice/notice";

@Injectable()
export class NoticeService {
  constructor(
    @InjectModel("Notice") private readonly noticeModel: Model<any>,
  ) {}

  public async create(input: NoticeInput): Promise<Notice> {
    const result = await this.noticeModel.create(input);
    return result.toObject() as any;
  }

  public getList(): Promise<Notice[]> {
    return this.noticeModel
      .find()
      .sort({ createdAt: -1 })
      .limit(20)
      .lean<Notice[]>() as any;
  }
}
