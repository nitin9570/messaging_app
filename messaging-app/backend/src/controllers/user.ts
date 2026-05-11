import User from "@/models/User";
import { successResponse } from "@/utils/response";
import { Response } from "express";
import { AuthRequest } from "@/middleware/auth";

export const searchUsers = async (req: AuthRequest, res: Response) => {
  try {
    const { query } = req.query;

    if (!query || typeof query !== "string") {
      return res
        .status(400)
        .json({ success: false, message: "Search query is required" });
    }

    const users = await User.find({
      $or: [
        { username: { $regex: query, $options: "i" } },
        { email: { $regex: query, $options: "i" } },
      ],
      _id: { $ne: req.userId },
      blockedUsers: { $ne: req.userId },
    })
      .select("-password")
      .limit(20);

    return res.json(successResponse(users));
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const blockUser = async (req: AuthRequest, res: Response) => {
  try {
    const { userId } = req.params;

    await User.findByIdAndUpdate(req.userId, {
      $addToSet: { blockedUsers: userId },
    });

    return res.json(successResponse(null, "User blocked successfully"));
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const unblockUser = async (req: AuthRequest, res: Response) => {
  try {
    const { userId } = req.params;

    await User.findByIdAndUpdate(req.userId, {
      $pull: { blockedUsers: userId },
    });

    return res.json(successResponse(null, "User unblocked successfully"));
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getBlockedUsers = async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.userId).populate(
      "blockedUsers",
      "username profilePicture email",
    );

    return res.json(successResponse(user?.blockedUsers || []));
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateProfile = async (req: AuthRequest, res: Response) => {
  try {
    const { username, bio, profilePicture, status } = req.body;

    const user = await User.findByIdAndUpdate(
      req.userId,
      {
        username,
        bio,
        profilePicture,
        status,
      },
      { new: true },
    ).select("-password");

    return res.json(successResponse(user, "Profile updated successfully"));
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updatePrivacySettings = async (
  req: AuthRequest,
  res: Response,
) => {
  try {
    const { privacySettings } = req.body;

    const user = await User.findByIdAndUpdate(
      req.userId,
      { privacySettings },
      { new: true },
    ).select("-password");

    return res.json(successResponse(user, "Privacy settings updated"));
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
