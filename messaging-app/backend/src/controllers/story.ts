import Story from "@/models/Story";
import { successResponse } from "@/utils/response";
import { Response } from "express";
import { AuthRequest } from "@/middleware/auth";

export const createStory = async (req: AuthRequest, res: Response) => {
  try {
    const { type, content, mediaUrl } = req.body;

    const story = await Story.create({
      userId: req.userId,
      type,
      content,
      mediaUrl,
    });

    return res.status(201).json(successResponse(story));
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getStories = async (req: AuthRequest, res: Response) => {
  try {
    const stories = await Story.find({
      expiresAt: { $gt: new Date() },
    })
      .populate("userId", "username profilePicture")
      .sort({ createdAt: -1 });

    return res.json(successResponse(stories));
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const viewStory = async (req: AuthRequest, res: Response) => {
  try {
    const { storyId } = req.params;

    const story = await Story.findByIdAndUpdate(
      storyId,
      {
        $push: {
          viewedBy: {
            userId: req.userId,
            viewedAt: new Date(),
          },
        },
      },
      { new: true },
    );

    return res.json(successResponse(story));
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteStory = async (req: AuthRequest, res: Response) => {
  try {
    const { storyId } = req.params;

    await Story.findByIdAndDelete(storyId);

    return res.json(successResponse(null, "Story deleted"));
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
