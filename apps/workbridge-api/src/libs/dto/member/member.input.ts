import { Field, InputType } from "@nestjs/graphql";
import { IsEmail, IsIn, IsNotEmpty, Length } from "class-validator";
import { MemberType } from "../../enums/member.enum";

// Ro'yxatdan o'tishda keladigan ma'lumot
@InputType()
export class SignupInput {
  @IsEmail() // email formatini tekshiradi
  @Field(() => String)
  memberEmail!: string;

  @Length(8, 64) // parol 8 tadan 64 tagacha belgi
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

// Kirishda keladigan ma'lumot
@InputType()
export class LoginInput {
  @IsEmail()
  @Field(() => String)
  memberEmail!: string;

  @IsNotEmpty() // bo'sh bo'lmasin
  @Field(() => String)
  memberPassword!: string;
}
