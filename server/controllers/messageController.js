import Message from "../models/Message.js";
import Notification from "../models/Notifications.js";

export const sendMessage = async (req, res) => {
  const { receiver, content } = req.body;
  const msg = await Message.create({ sender: req.user.id, receiver, content });
  
  await Notification.create({
    user: receiver,
    title: "New Help Offer",
    message: `A community member offered to help: ${content.substring(0, 20)}...`,
    type: "Offer"
  });
  res.status(201).json(msg);
};

export const getMyMessages = async (req, res) => {
  const msgs = await Message.find({ $or: [{ sender: req.user.id }, { receiver: req.user.id }] })
    .populate("sender receiver", "name").sort("-createdAt");
  res.json(msgs);
};