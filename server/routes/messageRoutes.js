import express from "express";
import { sendMessage, getMyMessages } from "../controllers/messageController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/")
  .post(protect, sendMessage)
  .get(protect, getMyMessages);

export default router;