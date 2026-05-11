import express from "express";
import {
  getNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  deleteNotification,
} from "@/controllers/notification";
import { authMiddleware } from "@/middleware/auth";

const router = express.Router();

router.get("/", authMiddleware, getNotifications);
router.put("/:notificationId/read", authMiddleware, markNotificationAsRead);
router.put("/mark-all-read", authMiddleware, markAllNotificationsAsRead);
router.delete("/:notificationId", authMiddleware, deleteNotification);

export default router;
