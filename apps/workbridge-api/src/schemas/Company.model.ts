import { Schema } from "mongoose";
import { CompanyStatus } from "../libs/enums/company.enum";

const CompanySchema = new Schema(
  {
    // unique: bitta ish beruvchida bitta kompaniya
    memberId: {
      type: Schema.Types.ObjectId,
      ref: "Member",
      required: true,
      unique: true,
    },
    companyName: { type: String, required: true },
    companyIndustry: { type: String, required: true },
    companyLocation: { type: String, required: true },
    companyDesc: { en: String, ko: String },
    companyStatus: {
      type: String,
      enum: Object.values(CompanyStatus),
      default: CompanyStatus.PENDING,
    },
  },
  { timestamps: true, collection: "companies" },
);

export default CompanySchema;
