import express from "express";
import {
  searchUsers,
  blockUser,
  unblockUser,
  getBlockedUsers,
  updateProfile,
  updatePrivacySettings,
} from "@/controllers/user";
import { authMiddleware } from "@/middleware/auth";

const router = express.Router();

router.get("/search", authMiddleware, searchUsers);
router.post("/:userId/block", authMiddleware, blockUser);
router.post("/:userId/unblock", authMiddleware, unblockUser);
router.get("/blocked", authMiddleware, getBlockedUsers);
router.put("/profile", authMiddleware, updateProfile);
router.put("/privacy", authMiddleware, updatePrivacySettings);

export default router;
