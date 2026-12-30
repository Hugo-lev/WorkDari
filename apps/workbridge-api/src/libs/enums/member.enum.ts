import { registerEnumType } from "@nestjs/graphql";

// Foydalanuvchi roli
export enum MemberType {
  SEEKER = "SEEKER", // ish qidiruvchi
  EMPLOYER = "EMPLOYER", // ish beruvchi
  ADMIN = "ADMIN",
}
registerEnumType(MemberType, { name: "MemberType" });

export enum MemberStatus {
  ACTIVE = "ACTIVE",
  BLOCKED = "BLOCKED",
}
registerEnumType(MemberStatus, { name: "MemberStatus" });
