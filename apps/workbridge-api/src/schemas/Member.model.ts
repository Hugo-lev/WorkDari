import { Schema } from "mongoose";
import { MemberStatus, MemberType } from "../libs/enums/member.enum";

// Bazada bitta foydalanuvchi qanday saqlanishini tasvirlaydi
const MemberSchema = new Schema(
  {
    memberEmail: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    // select: false -> parol oddiy so'rovlarda qaytmaydi
    memberPassword: { type: String, required: true, select: false },
    memberFullName: { type: String, required: true },
    memberType: {
      type: String,
      enum: Object.values(MemberType),
      default: MemberType.SEEKER,
    },
    memberStatus: {
      type: String,
      enum: Object.values(MemberStatus),
      default: MemberStatus.ACTIVE,
    },
    memberPhone: { type: String },
    memberImage: { type: String },
  },
  { timestamps: true, collection: "members" }, // createdAt, updatedAt avtomatik
);

export default MemberSchema;
