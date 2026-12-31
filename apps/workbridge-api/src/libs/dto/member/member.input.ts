import { Field, InputType } from "@nestjs/graphql";
import {
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsOptional,
  Length,
  Matches,
} from "class-validator";
import { MemberType } from "../../enums/member.enum";

// Ro'yxatdan o'tishda keladigan ma'lumot
@InputType()
export class SignupInput {
  @IsEmail()
  @Field(() => String)
  memberEmail!: string;

  @Length(8, 64)
  @Field(() => String)
  memberPassword!: string;

  @Length(2, 50)
  @Field(() => String)
  memberFullName!: string;

  // Hech kim o'zini ADMIN qilib ro'yxatdan o'tkaza olmaydi
  @IsIn([MemberType.SEEKER, MemberType.EMPLOYER])
  @Field(() => MemberType)
  memberType!: MemberType;
}

@InputType()
export class LoginInput {
  @IsEmail()
  @Field(() => String)
  memberEmail!: string;

  @IsNotEmpty()
  @Field(() => String)
  memberPassword!: string;
}

// Profilni yangilash: hamma maydon ixtiyoriy
@InputType()
export class MemberUpdate {
  @IsOptional()
  @Length(2, 50)
  @Field(() => String, { nullable: true })
  memberFullName?: string;

  @IsOptional()
  @Matches(/^[0-9+\- ]{7,20}$/)
  @Field(() => String, { nullable: true })
  memberPhone?: string;
}
