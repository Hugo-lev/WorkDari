import { Field, ID, InputType, Int, ObjectType } from "@nestjs/graphql";
import { Type } from "class-transformer";
import {
  ArrayMaxSize,
  IsArray,
  IsDate,
  IsDefined,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Length,
  Max,
  MaxLength,
  Min,
  MinDate,
  ValidateNested,
} from "class-validator";
import { JobStatus, JobType } from "../../enums/job.enum";
import { LangText, LangTextInput, PageInput } from "../common/common";

@InputType()
export class JobInput {
  @IsDefined()
  @ValidateNested()
  @Type(() => LangTextInput)
  @Field(() => LangTextInput)
  jobTitle: LangTextInput;

  @IsDefined()
  @ValidateNested()
  @Type(() => LangTextInput)
  @Field(() => LangTextInput)
  jobDesc: LangTextInput;

  @IsEnum(JobType)
  @Field(() => JobType)
  jobType: JobType;

  @Length(2, 50)
  @Field(() => String)
  jobLocation: string;

  @Length(2, 50)
  @Field(() => String)
  jobIndustry: string;

  @IsInt()
  @Min(0)
  @Field(() => Int)
  salaryMin: number;

  @IsInt()
  @Min(0)
  @Field(() => Int)
  salaryMax: number;

  @IsArray()
  @ArrayMaxSize(10)
  @IsString({ each: true })
  @Field(() => [String])
  visaTypes: string[];

  @IsInt()
  @Min(0)
  @Max(6)
  @Field(() => Int)
  topikLevel: number;

  @IsDate()
  @MinDate(() => new Date())
  @Field(() => Date)
  deadline: Date;
}

// Qidiruv filtrlari: hammasi ixtiyoriy
@InputType()
export class JobSearch extends PageInput {
  @IsOptional()
  @MaxLength(50)
  @Field(() => String, { nullable: true })
  text?: string;

  @IsOptional()
  @IsString()
  @Field(() => String, { nullable: true })
  location?: string;

  @IsOptional()
  @IsString()
  @Field(() => String, { nullable: true })
  industry?: string;

  @IsOptional()
  @IsEnum(JobType)
  @Field(() => JobType, { nullable: true })
  jobType?: JobType;

  @IsOptional()
  @IsInt()
  @Field(() => Int, { nullable: true })
  minSalary?: number;

  @IsOptional()
  @IsString()
  @Field(() => String, { nullable: true })
  visaType?: string;

  // Nomzodning darajasi: shu darajaga mos ishlar chiqadi
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(6)
  @Field(() => Int, { nullable: true })
  myTopikLevel?: number;
}

@ObjectType()
export class Job {
  @Field(() => ID) _id: string;
  @Field(() => ID) companyId: string;
  @Field(() => LangText) jobTitle: LangText;
  @Field(() => LangText) jobDesc: LangText;
  @Field(() => JobType) jobType: JobType;
  @Field(() => JobStatus) jobStatus: JobStatus;
  @Field(() => String) jobLocation: string;
  @Field(() => String) jobIndustry: string;
  @Field(() => Int) salaryMin: number;
  @Field(() => Int) salaryMax: number;
  @Field(() => [String]) visaTypes: string[];
  @Field(() => Int) topikLevel: number;
  @Field(() => Date) deadline: Date;
  @Field(() => Int) jobViews: number;
  @Field(() => Int) jobLikes: number;
  @Field(() => Int) jobApplications: number;
  @Field(() => Date) createdAt: Date;
}

@ObjectType()
export class Jobs {
  @Field(() => [Job]) list: Job[];
  @Field(() => Int) total: number;
}
