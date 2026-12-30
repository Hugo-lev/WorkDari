import { registerEnumType } from "@nestjs/graphql";

export enum CompanyStatus {
  PENDING = "PENDING", // admin tasdig'ini kutyapti
  APPROVED = "APPROVED",
  REJECTED = "REJECTED",
}
registerEnumType(CompanyStatus, { name: "CompanyStatus" });
