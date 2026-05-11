import express from "express";
import { initiateCall, endCall, getCallHistory } from "@/controllers/call";
import { authMiddleware } from "@/middleware/auth";

const router = express.Router();

router.post("/", authMiddleware, initiateCall);
router.put("/:callId/end", authMiddleware, endCall);
router.get("/history", authMiddleware, getCallHistory);

export default router;
