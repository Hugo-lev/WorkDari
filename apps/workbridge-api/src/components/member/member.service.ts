import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import {
  LoginInput,
  MemberUpdate,
  SignupInput,
} from "../../libs/dto/member/member.input";
import { Member } from "../../libs/dto/member/member";
import { MemberStatus } from "../../libs/enums/member.enum";
import { AuthService } from "../auth/auth.service";

@Injectable()
export class MemberService {
  constructor(
    @InjectModel("Member") private readonly memberModel: Model<any>,
    private readonly authService: AuthService,
  ) {}

  public async signup(input: SignupInput): Promise<Member> {
    const memberPassword = await this.authService.hashPassword(
      input.memberPassword,
    );
    try {
      const created = await this.memberModel.create({
        ...input,
        memberPassword,
      });
      return this.withToken(created.toObject());
    } catch (err: any) {
      // 11000 = unique maydon takrorlandi
      if (err.code === 11000) throw new BadRequestException("Bu email band");
      throw err;
    }
  }

  public async login(input: LoginInput): Promise<Member> {
    const member: any = await this.memberModel
      .findOne({ memberEmail: input.memberEmail.toLowerCase() })
      .select("+memberPassword")
      .lean();
    const ok =
      member &&
      (await this.authService.comparePassword(
        input.memberPassword,
        member.memberPassword,
      ));
    // Qaysi biri xato ekanini aytmaymiz (xavfsizlik uchun)
    if (!ok) throw new UnauthorizedException("Email yoki parol noto'g'ri");
    if (member.memberStatus !== MemberStatus.ACTIVE)
      throw new UnauthorizedException("Akkaunt bloklangan");
    return this.withToken(member);
  }

  public async updateMember(
    memberId: string,
    input: MemberUpdate,
  ): Promise<Member> {
    const result = await this.memberModel
      .findByIdAndUpdate(memberId, input, { new: true })
      .lean<Member>();
    if (!result) throw new NotFoundException("Foydalanuvchi topilmadi");
    return result;
  }

  // ADMIN: foydalanuvchini bloklash yoki qayta ochish (adminni bloklab bo'lmaydi)
  public async setMemberStatus(
    memberId: string,
    memberStatus: MemberStatus,
  ): Promise<Member> {
    const result = await this.memberModel
      .findOneAndUpdate(
        { _id: memberId, memberType: { $ne: "ADMIN" } },
        { memberStatus },
        { new: true },
      )
      .lean<Member>();
    if (!result) throw new NotFoundException("Foydalanuvchi topilmadi");
    return result;
  }

  private async withToken(member: any): Promise<Member> {
    delete member.memberPassword;
    member.accessToken = await this.authService.createToken(String(member._id));
    return member;
  }
}
