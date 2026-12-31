import { Schema } from "mongoose";

// Admin yozadigan e'lonlar, ikki tilda
const NoticeSchema = new Schema(
  {
    noticeTitle: { en: String, ko: String },
    noticeContent: { en: String, ko: String },
  },
  { timestamps: true, collection: "notices" },
);

export default NoticeSchema;
