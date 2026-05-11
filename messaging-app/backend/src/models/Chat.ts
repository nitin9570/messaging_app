import mongoose, { Schema, Document } from "mongoose";

export interface IChat extends Document {
  type: "private" | "group";
  participants: mongoose.Types.ObjectId[];
  lastMessage?: mongoose.Types.ObjectId;
  lastMessageTime: Date;
  unreadCount: Map<string, number>;
  isPinned: boolean;
  isArchived: boolean;
  name?: string;
  groupPicture?: string;
  admin?: mongoose.Types.ObjectId;
  admins?: mongoose.Types.ObjectId[];
  description?: string;
  settings?: {
    allowOnlyAdminsToSend: boolean;
    allowMembersToAddMembers: boolean;
    disappearingMessagesTimeout?: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

const chatSchema = new Schema<IChat>(
  {
    type: { type: String, enum: ["private", "group"], required: true },
    participants: [
      { type: Schema.Types.ObjectId, ref: "User", required: true },
    ],
    lastMessage: { type: Schema.Types.ObjectId, ref: "Message" },
    lastMessageTime: { type: Date, default: Date.now },
    unreadCount: { type: Map, of: Number, default: new Map() },
    isPinned: { type: Boolean, default: false },
    isArchived: { type: Boolean, default: false },
    name: String,
    groupPicture: String,
    admin: { type: Schema.Types.ObjectId, ref: "User" },
    admins: [{ type: Schema.Types.ObjectId, ref: "User" }],
    description: String,
    settings: {
      allowOnlyAdminsToSend: { type: Boolean, default: false },
      allowMembersToAddMembers: { type: Boolean, default: true },
      disappearingMessagesTimeout: Number,
    },
  },
  { timestamps: true },
);

chatSchema.index({ participants: 1 });
chatSchema.index({ lastMessageTime: -1 });

export default mongoose.model<IChat>("Chat", chatSchema);
