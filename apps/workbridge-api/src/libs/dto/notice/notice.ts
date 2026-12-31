import { Field, ID, InputType, ObjectType } from "@nestjs/graphql";
import { Type } from "class-transformer";
import { IsDefined, ValidateNested } from "class-validator";
import { LangText, LangTextInput } from "../common/common";

@InputType()
export class NoticeInput {
  @IsDefined()
  @ValidateNested()
  @Type(() => LangTextInput)
  @Field(() => LangTextInput)
  noticeTitle: LangTextInput;

  @IsDefined()
  @ValidateNested()
  @Type(() => LangTextInput)
  @Field(() => LangTextInput)
  noticeContent: LangTextInput;
}

@ObjectType()
export class Notice {
  @Field(() => ID) _id: string;
  @Field(() => LangText) noticeTitle: LangText;
  @Field(() => LangText) noticeContent: LangText;
  @Field(() => Date) createdAt: Date;
}
