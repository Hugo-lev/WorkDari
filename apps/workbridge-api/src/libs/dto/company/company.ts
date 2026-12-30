import { Field, ID, InputType, ObjectType } from "@nestjs/graphql";
import { IsNotEmpty, IsOptional, Length, ValidateNested } from "class-validator";
import { Type } from "class-transformer";
import { CompanyStatus } from "../../enums/company.enum";
import { LangText, LangTextInput } from "../common/common";

@InputType()
export class CompanyInput {
  @IsNotEmpty()
  @Length(2, 100)
  @Field(() => String)
  companyName: string;

  @IsNotEmpty()
  @Length(2, 100)
  @Field(() => String)
  companyIndustry: string;

  @IsNotEmpty()
  @Length(2, 100)
  @Field(() => String)
  companyLocation: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => LangTextInput)
  @Field(() => LangTextInput, { nullable: true })
  companyDesc?: LangTextInput;
}

@ObjectType()
export class Company {
  @Field(() => ID)
  _id: string;

  @Field(() => ID)
  memberId: string;

  @Field(() => String)
  companyName: string;

  @Field(() => String)
  companyIndustry: string;

  @Field(() => String)
  companyLocation: string;

  @Field(() => LangText, { nullable: true })
  companyDesc?: LangText;

  @Field(() => CompanyStatus)
  companyStatus: CompanyStatus;

  @Field(() => Date)
  createdAt: Date;
}
