import { Schema } from "mongoose";
import { TargetGroup } from "../libs/enums/group.enum";

const LikeSchema = new Schema(
  {
    memberId: { type: Schema.Types.ObjectId, required: true },
    likeRefId: { type: Schema.Types.ObjectId, required: true },
    likeGroup: {
      type: String,
      enum: Object.values(TargetGroup),
      required: true,
    },
  },
  { timestamps: true, collection: "likes" },
);
LikeSchema.index({ memberId: 1, likeRefId: 1 }, { unique: true });

export default LikeSchema;
