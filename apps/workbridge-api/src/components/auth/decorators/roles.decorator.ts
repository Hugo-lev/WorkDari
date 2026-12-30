import { SetMetadata } from "@nestjs/common";
import { MemberType } from "../../../libs/enums/member.enum";

// @Roles(MemberType.ADMIN) -> bu so'rovga qaysi rollar kira oladi
export const Roles = (...roles: MemberType[]) => SetMetadata("roles", roles);
