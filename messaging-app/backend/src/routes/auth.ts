import express from "express";
import {
  authRegister,
  authLogin,
  authLogout,
  getProfile,
} from "@/controllers/auth";
import { authMiddleware } from "@/middleware/auth";
import { authLimiter } from "@/middleware/rateLimiter";

const router = express.Router();

router.post("/register", authLimiter, authRegister);
router.post("/login", authLimiter, authLogin);
router.post("/logout", authMiddleware, authLogout);
router.get("/profile", authMiddleware, getProfile);

export default router;
