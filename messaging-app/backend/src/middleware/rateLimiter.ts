import { Request, Response, NextFunction } from "express";
import rateLimit from "express-rate-limit";
import config from "@/config";

export const limiter = rateLimit({
  windowMs: config.RATE_LIMIT_WINDOW_MS,
  max: config.RATE_LIMIT_MAX_REQUESTS,
  message: "Too many requests, please try again later.",
  standardHeaders: true,
  legacyHeaders: false,
});

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 requests
  message: "Too many login attempts, please try again later.",
  skip: (req: Request) => req.method !== "POST",
});
