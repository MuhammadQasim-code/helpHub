import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  message: { type: String },
  type: { type: String, enum: ['Match', 'Offer', 'System', 'Badge'], default: 'Match' },
  read: { type: Boolean, default: false },
  link: { type: String }
}, { timestamps: true });

// Check if model exists to prevent OverwriteModelError
const Notification = mongoose.models.Notification || mongoose.model("Notification", notificationSchema);

export default Notification; // Exporting the compiled model