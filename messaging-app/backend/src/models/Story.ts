import mongoose, { Schema, Document } from "mongoose";

export interface IStory extends Document {
  userId: mongoose.Types.ObjectId;
  type: "text" | "image" | "video";
  content: string;
  mediaUrl?: string;
  viewedBy: { userId: mongoose.Types.ObjectId; viewedAt: Date }[];
  expiresAt: Date;
  createdAt: Date;
}

const storySchema = new Schema<IStory>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, enum: ["text", "image", "video"], required: true },
    content: String,
    mediaUrl: String,
    viewedBy: [
      {
        userId: { type: Schema.Types.ObjectId, ref: "User" },
        viewedAt: { type: Date, default: Date.now },
      },
    ],
    expiresAt: {
      type: Date,
      default: () => new Date(Date.now() + 24 * 60 * 60 * 1000),
    },
  },
  { timestamps: true },
);

storySchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model<IStory>("Story", storySchema);
