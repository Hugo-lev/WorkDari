import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import { GqlExecutionContext } from "@nestjs/graphql";

// Guard aniqlagan foydalanuvchini resolver ichida olish
export const AuthMember = createParamDecorator(
  (field: string | undefined, context: ExecutionContext) => {
    const request =
      context.getType<string>() === "graphql"
        ? GqlExecutionContext.create(context).getContext().req
        : context.switchToHttp().getRequest();
    return field ? request.authMember?.[field] : request.authMember;
  },
);
