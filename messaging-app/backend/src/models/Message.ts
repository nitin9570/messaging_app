import mongoose, { Schema, Document } from "mongoose";

export interface IMessage extends Document {
  chatId: mongoose.Types.ObjectId;
  senderId: mongoose.Types.ObjectId;
  content: string;
  messageType: "text" | "image" | "video" | "audio" | "document" | "location";
  mediaUrl?: string;
  mediaSize?: number;
  status: "sent" | "delivered" | "read";
  readBy: { userId: mongoose.Types.ObjectId; readAt: Date }[];
  replyTo?: mongoose.Types.ObjectId;
  reactions: { emoji: string; users: mongoose.Types.ObjectId[] }[];
  isDeleted: boolean;
  deletedFor: mongoose.Types.ObjectId[];
  editHistory?: { editedContent: string; editedAt: Date }[];
  createdAt: Date;
  updatedAt: Date;
}

const messageSchema = new Schema<IMessage>(
  {
    chatId: { type: Schema.Types.ObjectId, ref: "Chat", required: true },
    senderId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    content: { type: String, required: true },
    messageType: {
      type: String,
      enum: ["text", "image", "video", "audio", "document", "location"],
      default: "text",
    },
    mediaUrl: String,
    mediaSize: Number,
    status: {
      type: String,
      enum: ["sent", "delivered", "read"],
      default: "sent",
    },
    readBy: [
      {
        userId: { type: Schema.Types.ObjectId, ref: "User" },
        readAt: { type: Date, default: Date.now },
      },
    ],
    replyTo: { type: Schema.Types.ObjectId, ref: "Message" },
    reactions: [
      {
        emoji: String,
        users: [{ type: Schema.Types.ObjectId, ref: "User" }],
      },
    ],
    isDeleted: { type: Boolean, default: false },
    deletedFor: [{ type: Schema.Types.ObjectId, ref: "User" }],
    editHistory: [
      {
        editedContent: String,
        editedAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true },
);

messageSchema.index({ chatId: 1, createdAt: -1 });
messageSchema.index({ senderId: 1 });

export default mongoose.model<IMessage>("Message", messageSchema);
