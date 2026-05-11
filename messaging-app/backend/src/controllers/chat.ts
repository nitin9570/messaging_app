import { Response } from "express";
import { AuthRequest } from "@/middleware/auth";
import Chat from "@/models/Chat";
import Message from "@/models/Message";
import { successResponse } from "@/utils/response";
import mongoose from "mongoose";

export const getChats = async (req: AuthRequest, res: Response) => {
  try {
    const chats = await Chat.find({
      participants: req.userId,
      isArchived: false,
    })
      .populate("participants", "username profilePicture isOnline")
      .populate("lastMessage")
      .sort({ lastMessageTime: -1 });

    return res.json(successResponse(chats));
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const createChat = async (req: AuthRequest, res: Response) => {
  try {
    const { participantId, participantIds = [], type = "private", name } = req.body;

    // Check if chat already exists (for private chats)
    if (type === "private") {
      if (!participantId) {
        return res
          .status(400)
          .json({ success: false, message: "participantId is required" });
      }

      const existingChat = await Chat.findOne({
        type: "private",
        participants: { $all: [req.userId, participantId] },
      })
        .populate("participants", "username profilePicture isOnline")
        .populate("lastMessage");

      if (existingChat) {
        return res.json(successResponse(existingChat));
      }
    }

    const participants =
      type === "group"
        ? Array.from(new Set([req.userId, ...participantIds]))
        : [req.userId, participantId];

    if (type === "group" && (!name || participants.length < 3)) {
      return res.status(400).json({
        success: false,
        message: "Group name and at least two members are required",
      });
    }

    const chat = await Chat.create({
      type,
      participants,
      name: type === "group" ? name : undefined,
      admin: type === "group" ? req.userId : undefined,
      admins: type === "group" ? [req.userId] : undefined,
      lastMessageTime: new Date(),
    });

    await chat.populate("participants", "username profilePicture isOnline");

    return res.status(201).json(successResponse(chat));
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getChatMessages = async (req: AuthRequest, res: Response) => {
  try {
    const { chatId } = req.params;
    const { page = 1, limit = 50 } = req.query;

    const chat = await Chat.findOne({ _id: chatId, participants: req.userId });
    if (!chat) {
      return res.status(404).json({
        success: false,
        message: "Chat not found",
      });
    }

    const messages = await Message.find({ chatId })
      .populate("senderId", "username profilePicture")
      .sort({ createdAt: -1 })
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    return res.json(successResponse(messages.reverse()));
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const sendMessage = async (req: AuthRequest, res: Response) => {
  try {
    const { chatId, content, messageType = "text", mediaUrl } = req.body;

    if (!content?.trim()) {
      return res
        .status(400)
        .json({ success: false, message: "Message content is required" });
    }

    const chat = await Chat.findOne({ _id: chatId, participants: req.userId });
    if (!chat) {
      return res.status(404).json({
        success: false,
        message: "Chat not found",
      });
    }

    const message = await Message.create({
      chatId,
      senderId: req.userId,
      content: content.trim(),
      messageType,
      mediaUrl,
      status: "sent",
    });

    // Update chat last message
    await Chat.findByIdAndUpdate(chatId, {
      lastMessage: message._id,
      lastMessageTime: new Date(),
    });

    await message.populate("senderId", "username profilePicture");

    return res.status(201).json(successResponse(message));
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
