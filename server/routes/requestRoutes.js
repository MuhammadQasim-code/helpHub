// server/routes/requestRoutes.js
import express from "express";
import { 
  createRequest, 
  getRequests, 
  getRequestById, // Ensure this is imported!
  getAISuggestions 
} from "../controllers/requestController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/analyze", protect, getAISuggestions);

router.route("/")
  .get(getRequests) 
  .post(protect, createRequest);

router.route("/:id")
  .get(getRequestById); 

export default router;