import Notification from "@/models/Notification";
import { successResponse } from "@/utils/response";
import { Response } from "express";
import { AuthRequest } from "@/middleware/auth";

export const getNotifications = async (req: AuthRequest, res: Response) => {
  try {
    const { page = 1, limit = 20 } = req.query;

    const notifications = await Notification.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    const total = await Notification.countDocuments({ userId: req.userId });

    return res.json(
      successResponse({
        notifications,
        total,
        page: Number(page),
        pages: Math.ceil(total / Number(limit)),
      }),
    );
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const markNotificationAsRead = async (
  req: AuthRequest,
  res: Response,
) => {
  try {
    const { notificationId } = req.params;

    const notification = await Notification.findByIdAndUpdate(
      notificationId,
      { isRead: true },
      { new: true },
    );

    return res.json(successResponse(notification));
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const markAllNotificationsAsRead = async (
  req: AuthRequest,
  res: Response,
) => {
  try {
    await Notification.updateMany(
      { userId: req.userId, isRead: false },
      { isRead: true },
    );

    return res.json(successResponse(null, "All notifications marked as read"));
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteNotification = async (req: AuthRequest, res: Response) => {
  try {
    const { notificationId } = req.params;

    await Notification.findByIdAndDelete(notificationId);

    return res.json(successResponse(null, "Notification deleted"));
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const createNotification = async (userId: string, notification: any) => {
  try {
    await Notification.create({
      userId,
      ...notification,
    });
  } catch (error) {
    console.error("Error creating notification:", error);
  }
};
