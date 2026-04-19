import express from "express";
import { 
  registerUser, 
  loginUser, 
  getProfile, 
  updateProfile,
  getLeaderboard 
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/leaderboard", getLeaderboard);

// Protected routes (Requires valid Bearer Token)
router.route("/profile")
  .get(protect, getProfile)
  .put(protect, updateProfile);

export default router;