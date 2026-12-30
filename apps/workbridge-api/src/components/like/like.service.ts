import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { TargetGroup } from "../../libs/enums/group.enum";

@Injectable()
export class LikeService {
  constructor(@InjectModel("Like") private readonly likeModel: Model<any>) {}

  // Toggle: like bor bo'lsa o'chiradi (-1), yo'q bo'lsa qo'shadi (+1)
  public async toggle(
    memberId: string,
    likeRefId: string,
    likeGroup: TargetGroup,
  ): Promise<number> {
    const removed = await this.likeModel.findOneAndDelete({
      memberId,
      likeRefId,
    });
    if (removed) return -1;
    try {
      await this.likeModel.create({ memberId, likeRefId, likeGroup });
      return 1;
    } catch (err: any) {
      if (err.code === 11000) return 0; // ikki marta tez bosilgan
      throw err;
    }
  }
}
