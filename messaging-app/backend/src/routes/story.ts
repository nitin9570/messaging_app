import express from "express";
import {
  createStory,
  getStories,
  viewStory,
  deleteStory,
} from "@/controllers/story";
import { authMiddleware } from "@/middleware/auth";

const router = express.Router();

router.post("/", authMiddleware, createStory);
router.get("/", authMiddleware, getStories);
router.put("/:storyId/view", authMiddleware, viewStory);
router.delete("/:storyId", authMiddleware, deleteStory);

export default router;
