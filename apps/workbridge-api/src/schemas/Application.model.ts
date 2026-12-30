import { Schema } from "mongoose";
import { ApplicationStatus } from "../libs/enums/application.enum";

const ApplicationSchema = new Schema(
  {
    jobId: { type: Schema.Types.ObjectId, ref: "Job", required: true },
    memberId: { type: Schema.Types.ObjectId, ref: "Member", required: true }, // nomzod
    employerId: { type: Schema.Types.ObjectId, ref: "Member", required: true },
    resumeId: { type: Schema.Types.ObjectId, ref: "Resume", required: true },
    coverLetter: { type: String },
    applicationStatus: {
      type: String,
      enum: Object.values(ApplicationStatus),
      default: ApplicationStatus.PENDING,
    },
  },
  { timestamps: true, collection: "applications" },
);

// Bitta nomzod bitta ishga faqat bir marta ariza beradi
ApplicationSchema.index({ jobId: 1, memberId: 1 }, { unique: true });

export default ApplicationSchema;
