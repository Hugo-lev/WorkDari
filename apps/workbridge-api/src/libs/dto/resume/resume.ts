import { Field, ID, InputType, Int, ObjectType } from "@nestjs/graphql";
import { Type } from "class-transformer";
import {
  ArrayMaxSize,
  IsInt,
  IsOptional,
  IsString,
  Length,
  Max,
  Min,
  ValidateNested,
} from "class-validator";

@InputType()
export class ExperienceInput {
  @Length(1, 100) @Field(() => String) company: string;
  @Length(1, 100) @Field(() => String) position: string;
  @IsInt() @Min(0) @Field(() => Int) months: number;
}

@InputType()
export class EducationInput {
  @Length(1, 100) @Field(() => String) school: string;
  @Length(1, 100) @Field(() => String) major: string;
  @IsInt() @Min(1950) @Max(2100) @Field(() => Int) graduationYear: number;
}

@InputType()
export class ResumeInput {
  @Length(2, 120)
  @Field(() => String)
  headline: string;

  @ArrayMaxSize(30)
  @IsString({ each: true })
  @Field(() => [String])
  skills: string[];

  @ArrayMaxSize(20)
  @ValidateNested({ each: true })
  @Type(() => ExperienceInput)
  @Field(() => [ExperienceInput])
  experiences: ExperienceInput[];

  @ArrayMaxSize(10)
  @ValidateNested({ each: true })
  @Type(() => EducationInput)
  @Field(() => [EducationInput])
  educations: EducationInput[];

  @IsInt()
  @Min(0)
  @Max(6)
  @Field(() => Int)
  topikLevel: number;

  @IsOptional()
  @Length(1, 10)
  @Field(() => String, { nullable: true })
  visaType?: string;
}

@ObjectType()
export class Experience {
  @Field(() => String) company: string;
  @Field(() => String) position: string;
  @Field(() => Int) months: number;
}

@ObjectType()
export class Education {
  @Field(() => String) school: string;
  @Field(() => String) major: string;
  @Field(() => Int) graduationYear: number;
}

@ObjectType()
export class Resume {
  @Field(() => ID) _id: string;
  @Field(() => ID) memberId: string;
  @Field(() => String) headline: string;
  @Field(() => [String]) skills: string[];
  @Field(() => [Experience]) experiences: Experience[];
  @Field(() => [Education]) educations: Education[];
  @Field(() => Int) topikLevel: number;
  @Field(() => String, { nullable: true }) visaType?: string;
  @Field(() => String, { nullable: true }) resumeFile?: string;
}
