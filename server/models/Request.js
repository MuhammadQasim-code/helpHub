// server/models/Request.js
import mongoose from "mongoose";

const requestSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  urgency: { type: String, default: "Medium" },
  tags: { type: [String], default: [] },
  location: { type: String, default: "Remote" }, // Make sure this is here!
  status: { type: String, enum: ["Open", "In Progress", "Completed"], default: "Open" },
  creator: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

export default mongoose.model("Request", requestSchema);