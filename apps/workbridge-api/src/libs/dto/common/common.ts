import { Field, InputType, Int, ObjectType } from "@nestjs/graphql";
import { IsInt, Max, Min } from "class-validator";

@ObjectType()
export class LangText {
  @Field(() => String)
  en: string;

  @Field(() => String)
  ko: string;
}

@InputType()
export class LangTextInput {
  @Field(() => String)
  en: string;

  @Field(() => String)
  ko: string;
}

@InputType()
export class PageInput {
  @IsInt()
  @Min(1)
  @Field(() => Int, { defaultValue: 1 })
  page = 1;

  @IsInt()
  @Min(1)
  @Max(100)
  @Field(() => Int, { defaultValue: 20 })
  limit = 20;
}
