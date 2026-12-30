import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import CompanySchema from "../../schemas/Company.model";
import { CompanyResolver } from "./company.resolver";
import { CompanyService } from "./company.service";

@Module({
  imports: [
    MongooseModule.forFeature([{ name: "Company", schema: CompanySchema }]),
  ],
  providers: [CompanyResolver, CompanyService],
  exports: [CompanyService], // job moduli ham ishlatadi
})
export class CompanyModule {}
