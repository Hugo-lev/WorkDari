import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { GqlExecutionContext } from "@nestjs/graphql";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { MemberStatus, MemberType } from "../../../libs/enums/member.enum";
import { AuthService } from "../auth.service";

// Guard: resolver ishlashidan OLDIN tekshiradi
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly authService: AuthService,
    @InjectModel("Member") private readonly memberModel: Model<any>,
  ) {}

  public async canActivate(context: ExecutionContext): Promise<boolean> {
    const request =
      context.getType<string>() === "graphql"
        ? GqlExecutionContext.create(context).getContext().req
        : context.switchToHttp().getRequest();

    // Header: "Authorization: Bearer <token>"
    const [type, token] = (request.headers.authorization ?? "").split(" ");
    if (type !== "Bearer" || !token)
      throw new UnauthorizedException("Avval login qiling");

    const memberId = await this.authService.verifyToken(token).catch(() => {
      throw new UnauthorizedException("Token yaroqsiz");
    });
    // Har safar bazadan olamiz: bloklangan odam eski token bilan kira olmaydi
    const member: any = await this.memberModel
      .findOne({ _id: memberId, memberStatus: MemberStatus.ACTIVE })
      .lean();
    if (!member) throw new UnauthorizedException("Foydalanuvchi topilmadi");

    const roles = this.reflector.get<MemberType[]>(
      "roles",
      context.getHandler(),
    );
    if (roles && !roles.includes(member.memberType))
      throw new ForbiddenException("Sizda ruxsat yo'q");

    member._id = String(member._id);
    request.authMember = member;
    return true;
  }
}
