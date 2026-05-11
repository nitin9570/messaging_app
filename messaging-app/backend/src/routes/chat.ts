import express from "express";
import {
  getChats,
  createChat,
  getChatMessages,
  sendMessage,
} from "@/controllers/chat";
import { authMiddleware } from "@/middleware/auth";

const router = express.Router();

router.get("/", authMiddleware, getChats);
router.post("/", authMiddleware, createChat);
router.get("/:chatId/messages", authMiddleware, getChatMessages);
router.post("/messages", authMiddleware, sendMessage);

export default router;
