import mongoose, { Schema, Document } from "mongoose";

export interface ICall extends Document {
  callerId: mongoose.Types.ObjectId;
  recipientId: mongoose.Types.ObjectId;
  chatId: mongoose.Types.ObjectId;
  type: "voice" | "video" | "group";
  status: "ringing" | "accepted" | "declined" | "missed" | "ended";
  startTime?: Date;
  endTime?: Date;
  duration?: number;
  participants: mongoose.Types.ObjectId[];
  createdAt: Date;
}

const callSchema = new Schema<ICall>(
  {
    callerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    recipientId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    chatId: { type: Schema.Types.ObjectId, ref: "Chat", required: true },
    type: { type: String, enum: ["voice", "video", "group"], required: true },
    status: {
      type: String,
      enum: ["ringing", "accepted", "declined", "missed", "ended"],
      default: "ringing",
    },
    startTime: Date,
    endTime: Date,
    duration: Number,
    participants: [{ type: Schema.Types.ObjectId, ref: "User" }],
  },
  { timestamps: true },
);

export default mongoose.model<ICall>("Call", callSchema);
