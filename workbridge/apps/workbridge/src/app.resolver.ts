import { Query, Resolver } from "@nestjs/graphql";

@Resolver() // REST'dagi Controller'ning GraphQL'dagi o'xshashi
export class AppResolver {
  @Query(() => String) // ma'lumot o'qish so'rovi, matn qaytaradi
  public sayHello(): string {
    return "WorkBridge GraphQL API Server";
  }
}
