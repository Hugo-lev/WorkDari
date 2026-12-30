import { Field, ID, InputType, Int, ObjectType } from "@nestjs/graphql";
import { IsMongoId, IsOptional, MaxLength } from "class-validator";
import { ApplicationStatus } from "../../enums/application.enum";

@InputType()
export class ApplyInput {
  @IsMongoId()
  @Field(() => String)
  jobId: string;

  @IsOptional()
  @MaxLength(2000)
  @Field(() => String, { nullable: true })
  coverLetter?: string;
}

@ObjectType()
export class Application {
  @Field(() => ID) _id: string;
  @Field(() => ID) jobId: string;
  @Field(() => ID) memberId: string;
  @Field(() => ID) resumeId: string;
  @Field(() => String, { nullable: true }) coverLetter?: string;
  @Field(() => ApplicationStatus) applicationStatus: ApplicationStatus;
  @Field(() => Date) createdAt: Date;
}

@ObjectType()
export class Applications {
  @Field(() => [Application]) list: Application[];
  @Field(() => Int) total: number;
}
