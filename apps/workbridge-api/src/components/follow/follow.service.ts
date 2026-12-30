import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { CompanyStatus } from "../../libs/enums/company.enum";

@Injectable()
export class FollowService {
  constructor(
    @InjectModel("Follow") private readonly followModel: Model<any>,
    @InjectModel("Company") private readonly companyModel: Model<any>,
  ) {}

  // true = kuzatyapti, false = kuzatish bekor qilindi
  public async toggleFollow(
    followerId: string,
    companyId: string,
  ): Promise<boolean> {
    if (await this.followModel.findOneAndDelete({ followerId, companyId }))
      return false;
    const exists = await this.companyModel.exists({
      _id: companyId,
      companyStatus: CompanyStatus.APPROVED,
    });
    if (!exists) throw new NotFoundException("Kompaniya topilmadi");
    await this.followModel.updateOne(
      { followerId, companyId },
      {},
      { upsert: true },
    );
    return true;
  }
}
