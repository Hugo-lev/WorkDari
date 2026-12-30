import { Schema } from "mongoose";
import { TargetGroup } from "../libs/enums/group.enum";

const ViewSchema = new Schema(
  {
    memberId: { type: Schema.Types.ObjectId, required: true },
    viewRefId: { type: Schema.Types.ObjectId, required: true },
    viewGroup: {
      type: String,
      enum: Object.values(TargetGroup),
      required: true,
    },
  },
  { timestamps: true, collection: "views" },
);
// Bir odam bir narsani ko'rgani faqat bir marta sanaladi
ViewSchema.index({ memberId: 1, viewRefId: 1 }, { unique: true });

export default ViewSchema;
