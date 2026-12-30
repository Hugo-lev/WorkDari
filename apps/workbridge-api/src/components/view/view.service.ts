import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { TargetGroup } from "../../libs/enums/group.enum";

@Injectable()
export class ViewService {
  constructor(@InjectModel("View") private readonly viewModel: Model<any>) {}

  // Yangi ko'rish bo'lsa true qaytaradi
  public async record(
    memberId: string,
    viewRefId: string,
    viewGroup: TargetGroup,
  ): Promise<boolean> {
    try {
      await this.viewModel.create({ memberId, viewRefId, viewGroup });
      return true;
    } catch (err: any) {
      if (err.code === 11000) return false;
      throw err;
    }
  }
}
