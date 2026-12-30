import { Schema } from "mongoose";

const ResumeSchema = new Schema(
  {
    memberId: {
      type: Schema.Types.ObjectId,
      ref: "Member",
      required: true,
      unique: true,
    },
    headline: { type: String, required: true },
    skills: { type: [String], default: [] },
    experiences: [
      { _id: false, company: String, position: String, months: Number },
    ],
    educations: [
      { _id: false, school: String, major: String, graduationYear: Number },
    ],
    topikLevel: { type: Number, default: 0 },
    visaType: { type: String },
    resumeFile: { type: String }, // private/resumes ichidagi fayl nomi
  },
  { timestamps: true, collection: "resumes" },
);

export default ResumeSchema;
