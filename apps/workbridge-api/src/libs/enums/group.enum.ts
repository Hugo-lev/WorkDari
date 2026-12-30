import { registerEnumType } from "@nestjs/graphql";

// Like va View qaysi narsaga tegishli
export enum TargetGroup {
  JOB = "JOB",
  ARTICLE = "ARTICLE",
}
registerEnumType(TargetGroup, { name: "TargetGroup" });
