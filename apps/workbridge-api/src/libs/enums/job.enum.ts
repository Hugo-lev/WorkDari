import { registerEnumType } from "@nestjs/graphql";

export enum JobType {
  FULL_TIME = "FULL_TIME",
  PART_TIME = "PART_TIME",
  CONTRACT = "CONTRACT",
  INTERNSHIP = "INTERNSHIP",
}
registerEnumType(JobType, { name: "JobType" });

export enum JobStatus {
  OPEN = "OPEN",
  CLOSED = "CLOSED",
}
registerEnumType(JobStatus, { name: "JobStatus" });
