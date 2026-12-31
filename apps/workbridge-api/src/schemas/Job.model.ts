import { Schema } from "mongoose";
import { JobStatus, JobType } from "../libs/enums/job.enum";

const JobSchema = new Schema(
  {
    memberId: { type: Schema.Types.ObjectId, ref: "Member", required: true },
    companyId: { type: Schema.Types.ObjectId, ref: "Company", required: true },
    jobTitle: { en: String, ko: String },
    jobDesc: { en: String, ko: String },
    jobType: { type: String, enum: Object.values(JobType), required: true },
    jobStatus: {
      type: String,
      enum: Object.values(JobStatus),
      default: JobStatus.OPEN,
    },
    jobLocation: { type: String, required: true },
    jobIndustry: { type: String, required: true },
    salaryMin: { type: Number, required: true }, // yillik maosh, won
    salaryMax: { type: Number, required: true },
    visaTypes: { type: [String], default: [] }, // masalan: E-7, F-2
    topikLevel: { type: Number, default: 0 }, // talab qilinadigan daraja
    deadline: { type: Date, required: true },
    jobViews: { type: Number, default: 0 },
    jobLikes: { type: Number, default: 0 },
    jobApplications: { type: Number, default: 0 },
    jobRank: { type: Number, default: 0 },
  },
  { timestamps: true, collection: "jobs" },
);

// index: qidiruvni tezlashtiradi
JobSchema.index({ jobStatus: 1, createdAt: -1 });

export default JobSchema;
