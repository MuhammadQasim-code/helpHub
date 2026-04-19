import jwt from "jsonwebtoken";

export const generateAccessToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      name: user.name,
      role: user.role // <--- IMPORTANT: Ensure this is here
    },
    process.env.JWT_ACCESS_SECRET,
    { expiresIn: "30d" }
  );
};

export const generateRefreshToken = (user) => {
  return jwt.sign(
    {
      id: user._id
    },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: "7d" }
  );  
};