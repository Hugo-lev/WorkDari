import { Schema } from "mongoose";

const CommentSchema = new Schema(
  {
    memberId: { type: Schema.Types.ObjectId, ref: "Member", required: true },
    articleId: {
      type: Schema.Types.ObjectId,
      ref: "BoardArticle",
      required: true,
    },
    commentContent: { type: String, required: true },
  },
  { timestamps: true, collection: "comments" },
);

export default CommentSchema;
