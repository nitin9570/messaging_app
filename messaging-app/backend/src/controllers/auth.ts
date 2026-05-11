import { Response } from "express";
import { AuthRequest } from "@/middleware/auth";
import User from "@/models/User";
import { hashPassword, comparePassword } from "@/utils/password";
import { generateToken, generateRefreshToken } from "@/utils/jwt";
import { successResponse } from "@/utils/response";

export const authRegister = async (req: AuthRequest, res: Response) => {
  try {
    const { email, password, username } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ success: false, message: "User already exists" });
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create user
    const user = await User.create({
      email,
      username,
      password: hashedPassword,
    });

    // Generate tokens
    const token = generateToken(user._id.toString());
    const refreshToken = generateRefreshToken(user._id.toString());

    const { password: _password, ...userData } = user.toObject();

    return res.status(201).json(
      successResponse(
        {
          user: userData,
          token,
          refreshToken,
        },
        "Registration successful",
      ),
    );
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const authLogin = async (req: AuthRequest, res: Response) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid credentials" });
    }

    // Compare password
    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid credentials" });
    }

    // Generate tokens
    const token = generateToken(user._id.toString());
    const refreshToken = generateRefreshToken(user._id.toString());

    // Update last seen
    user.lastSeen = new Date();
    await user.save();

    const { password: _password, ...userData } = user.toObject();

    return res.json(
      successResponse(
        {
          user: userData,
          token,
          refreshToken,
        },
        "Login successful",
      ),
    );
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const authLogout = async (req: AuthRequest, res: Response) => {
  try {
    // Update user online status
    if (req.userId) {
      await User.findByIdAndUpdate(req.userId, {
        isOnline: false,
        lastSeen: new Date(),
      });
    }

    return res.json(successResponse(null, "Logout successful"));
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getProfile = async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    const { password: _password, ...userData } = user.toObject();

    return res.json(successResponse(userData));
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
