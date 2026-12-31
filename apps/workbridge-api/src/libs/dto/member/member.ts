import { Field, ID, ObjectType } from '@nestjs/graphql';
import { MemberStatus, MemberType } from '../../enums/member.enum';

// Frontendga qaytadigan foydalanuvchi (parol yo'q!)
@ObjectType()
export class Member {
  @Field(() => ID)
  _id!: string;

  @Field(() => String)
  memberEmail!: string;

  @Field(() => String)
  memberFullName!: string;

  @Field(() => MemberType)
  memberType!: MemberType;

  @Field(() => MemberStatus)
  memberStatus!: MemberStatus;

  // "?" bor maydonlarga "!" kerak emas: ular bo'sh bo'lishi mumkin
  @Field(() => String, { nullable: true })
  memberPhone?: string;

  @Field(() => String, { nullable: true })
  memberImage?: string;

  @Field(() => Date)
  createdAt!: Date;

  // faqat signup va login javobida bo'ladi
  @Field(() => String, { nullable: true })
  accessToken?: string;
}
