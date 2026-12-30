import { Args, Mutation, Resolver } from "@nestjs/graphql";
import { LoginInput, SignupInput } from "../../libs/dto/member/member.input";
import { Member } from "../../libs/dto/member/member";
import { MemberService } from "./member.service";

// Resolver: GraphQL so'rovini qabul qilib, service ga uzatadi
@Resolver()
export class MemberResolver {
  constructor(private readonly memberService: MemberService) {}

  @Mutation(() => Member)
  public signup(@Args("input") input: SignupInput): Promise<Member> {
    return this.memberService.signup(input);
  }

  @Mutation(() => Member)
  public login(@Args("input") input: LoginInput): Promise<Member> {
    return this.memberService.login(input);
  }
}
