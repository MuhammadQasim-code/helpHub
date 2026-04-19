import User from "../models/User.js";
import { generateAccessToken } from "../utils/generateTokens.js";

export const registerUser = async (req, res) => {
  const { name, email, password, role } = req.body;
  const userExists = await User.findOne({ email });
  if (userExists) return res.status(400).json({ message: "User exists" });
  const user = await User.create({ name, email, password, role });
  const accessToken = generateAccessToken(user);
  res.status(201).json({ user: { _id: user._id, name: user.name, role: user.role }, accessToken });
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (user && (await user.matchPassword(password))) {
    const accessToken = generateAccessToken(user);
    res.json({ user: { _id: user._id, name: user.name, role: user.role }, accessToken });
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
};

export const getLeaderboard = async (req, res) => {
  const leaders = await User.find({}).sort({ trustScore: -1, contributions: -1 }).limit(10);
  res.json(leaders);
};

export const updateProfile = async (req, res) => {
  const user = await User.findById(req.user.id);
  Object.assign(user, req.body);
  const updated = await user.save();
  res.json(updated);
};

export const getProfile = async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  res.json(user);
};