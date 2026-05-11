import User from "@/models/User";
import Call from "@/models/Call";
import { successResponse } from "@/utils/response";
import { Response } from "express";
import { AuthRequest } from "@/middleware/auth";

export const initiateCall = async (req: AuthRequest, res: Response) => {
  try {
    const { recipientId, type = "voice", chatId } = req.body;

    const call = await Call.create({
      callerId: req.userId,
      recipientId,
      chatId,
      type,
      status: "ringing",
      participants: [req.userId, recipientId],
    });

    return res.status(201).json(successResponse(call));
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const endCall = async (req: AuthRequest, res: Response) => {
  try {
    const { callId } = req.params;
    const { duration } = req.body;

    const call = await Call.findByIdAndUpdate(
      callId,
      {
        status: "ended",
        endTime: new Date(),
        duration,
      },
      { new: true },
    );

    return res.json(successResponse(call));
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getCallHistory = async (req: AuthRequest, res: Response) => {
  try {
    const calls = await Call.find({
      $or: [{ callerId: req.userId }, { recipientId: req.userId }],
    })
      .populate("callerId", "username profilePicture")
      .populate("recipientId", "username profilePicture")
      .sort({ createdAt: -1 })
      .limit(50);

    return res.json(successResponse(calls));
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
