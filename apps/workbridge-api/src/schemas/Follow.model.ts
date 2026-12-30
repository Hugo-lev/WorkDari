import { Schema } from "mongoose";

const FollowSchema = new Schema(
  {
    followerId: { type: Schema.Types.ObjectId, required: true },
    companyId: { type: Schema.Types.ObjectId, required: true },
  },
  { timestamps: true, collection: "follows" },
);
FollowSchema.index({ followerId: 1, companyId: 1 }, { unique: true });

export default FollowSchema;
