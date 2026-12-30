import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Company, CompanyInput } from "../../libs/dto/company/company";
import { CompanyStatus } from "../../libs/enums/company.enum";

@Injectable()
export class CompanyService {
  constructor(
    @InjectModel("Company") private readonly companyModel: Model<any>,
  ) {}

  public async createCompany(
    memberId: string,
    input: CompanyInput,
  ): Promise<Company> {
    try {
      const result = await this.companyModel.create({ ...input, memberId });
      return result.toObject() as any;
    } catch (err: any) {
      if (err.code === 11000)
        throw new BadRequestException("Sizda kompaniya bor");
      throw err;
    }
  }

  public async getCompany(companyId: string): Promise<Company> {
    const result = await this.companyModel
      .findOne({ _id: companyId, companyStatus: CompanyStatus.APPROVED })
      .lean<Company>();
    if (!result) throw new NotFoundException("Kompaniya topilmadi");
    return result;
  }

  public async getMyCompany(memberId: string): Promise<Company> {
    const result = await this.companyModel
      .findOne({ memberId })
      .lean<Company>();
    if (!result) throw new NotFoundException("Avval kompaniya yarating");
    return result;
  }

  // ADMIN tasdiqlaydi yoki rad etadi
  public async setCompanyStatus(
    companyId: string,
    companyStatus: CompanyStatus,
  ): Promise<Company> {
    const result = await this.companyModel
      .findByIdAndUpdate(companyId, { companyStatus }, { new: true })
      .lean<Company>();
    if (!result) throw new NotFoundException("Kompaniya topilmadi");
    return result;
  }
}
