import { UseGuards } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { LoginInput, MemberUpdate, SignupInput } from '../../libs/dto/member/member.input';
import { Member } from '../../libs/dto/member/member';
import { MemberStatus, MemberType } from '../../libs/enums/member.enum';
import { ParseIdPipe } from '../../libs/pipes/parse-id.pipe';
import { AuthMember } from '../auth/decorators/authMember.decorator';
import { Roles } from '../auth/decorators/roles.decorator';
import { AuthGuard } from '../auth/guards/auth.guard';
import { MemberService } from './member.service';

// Resolver: GraphQL so'rovini qabul qilib, service ga uzatadi
@Resolver()
export class MemberResolver {
  constructor(private readonly memberService: MemberService) {}

  @Mutation(() => Member)
  public signup(@Args('input') input: SignupInput): Promise<Member> {
    return this.memberService.signup(input);
  }

  @Mutation(() => Member)
  public login(@Args('input') input: LoginInput): Promise<Member> {
    return this.memberService.login(input);
  }

  // Token egasining o'z profili
  @UseGuards(AuthGuard)
  @Query(() => Member)
  public getMe(@AuthMember() member: Member): Member {
    return member;
  }

  @UseGuards(AuthGuard)
  @Mutation(() => Member)
  public updateMember(@AuthMember('_id') memberId: string, @Args('input') input: MemberUpdate): Promise<Member> {
    return this.memberService.updateMember(memberId, input);
  }

  @Roles(MemberType.ADMIN)
  @UseGuards(AuthGuard)
  @Mutation(() => Member)
  public setMemberStatus(
    @Args('memberId', ParseIdPipe) memberId: string,
    @Args('status', { type: () => MemberStatus }) status: MemberStatus,
  ): Promise<Member> {
    return this.memberService.setMemberStatus(memberId, status);
  }
}
