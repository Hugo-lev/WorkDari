import { UseGuards } from "@nestjs/common";
import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";
import { Company, CompanyInput } from "../../libs/dto/company/company";
import { CompanyStatus } from "../../libs/enums/company.enum";
import { MemberType } from "../../libs/enums/member.enum";
import { ParseIdPipe } from "../../libs/pipes/parse-id.pipe";
import { AuthMember } from "../auth/decorators/authMember.decorator";
import { Roles } from "../auth/decorators/roles.decorator";
import { AuthGuard } from "../auth/guards/auth.guard";
import { CompanyService } from "./company.service";

@Resolver()
export class CompanyResolver {
  constructor(private readonly companyService: CompanyService) {}

  @Roles(MemberType.EMPLOYER)
  @UseGuards(AuthGuard)
  @Mutation(() => Company)
  public createCompany(
    @AuthMember("_id") memberId: string,
    @Args("input") input: CompanyInput,
  ): Promise<Company> {
    return this.companyService.createCompany(memberId, input);
  }

  @Query(() => Company)
  public getCompany(
    @Args("companyId", ParseIdPipe) companyId: string,
  ): Promise<Company> {
    return this.companyService.getCompany(companyId);
  }

  @Roles(MemberType.EMPLOYER)
  @UseGuards(AuthGuard)
  @Query(() => Company)
  public getMyCompany(
    @AuthMember("_id") memberId: string,
  ): Promise<Company> {
    return this.companyService.getMyCompany(memberId);
  }

  @Roles(MemberType.ADMIN)
  @UseGuards(AuthGuard)
  @Mutation(() => Company)
  public setCompanyStatus(
    @Args("companyId", ParseIdPipe) companyId: string,
    @Args("companyStatus", { type: () => CompanyStatus })
    companyStatus: CompanyStatus,
  ): Promise<Company> {
    return this.companyService.setCompanyStatus(companyId, companyStatus);
  }
}
