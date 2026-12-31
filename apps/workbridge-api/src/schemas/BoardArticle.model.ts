import { Schema } from "mongoose";

const BoardArticleSchema = new Schema(
  {
    memberId: { type: Schema.Types.ObjectId, ref: "Member", required: true },
    articleTitle: { type: String, required: true },
    articleContent: { type: String, required: true },
    articleLikes: { type: Number, default: 0 },
    articleComments: { type: Number, default: 0 },
  },
  { timestamps: true, collection: "boardArticles" },
);

export default BoardArticleSchema;
