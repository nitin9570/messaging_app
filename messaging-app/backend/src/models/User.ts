import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  email: string;
  phoneNumber?: string;
  username: string;
  profilePicture?: string;
  password: string;
  status?: string;
  bio?: string;
  isOnline: boolean;
  lastSeen: Date;
  blockedUsers: mongoose.Types.ObjectId[];
  devices: {
    deviceId: string;
    deviceName: string;
    deviceType: string;
    lastActive: Date;
  }[];
  twoFactorEnabled: boolean;
  privacySettings: {
    lastSeenVisibility: "everyone" | "contacts" | "nobody";
    profilePhotoVisibility: "everyone" | "contacts" | "nobody";
    statusVisibility: "everyone" | "contacts" | "nobody";
    readReceipts: boolean;
    onlineStatus: boolean;
  };
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    phoneNumber: { type: String, unique: true, sparse: true },
    username: { type: String, required: true },
    profilePicture: { type: String },
    password: { type: String, required: true },
    status: { type: String, default: "Hey there! I am using Messaging App" },
    bio: { type: String },
    isOnline: { type: Boolean, default: false },
    lastSeen: { type: Date, default: Date.now },
    blockedUsers: [{ type: Schema.Types.ObjectId, ref: "User" }],
    devices: [
      {
        deviceId: String,
        deviceName: String,
        deviceType: String,
        lastActive: { type: Date, default: Date.now },
      },
    ],
    twoFactorEnabled: { type: Boolean, default: false },
    privacySettings: {
      lastSeenVisibility: { type: String, default: "everyone" },
      profilePhotoVisibility: { type: String, default: "everyone" },
      statusVisibility: { type: String, default: "everyone" },
      readReceipts: { type: Boolean, default: true },
      onlineStatus: { type: Boolean, default: true },
    },
  },
  { timestamps: true },
);

export default mongoose.model<IUser>("User", userSchema);
