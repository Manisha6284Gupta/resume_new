import jwt from "jsonwebtoken";
// import User from "../models/User.js";
import User from '../models/userModel.js'

export const authenticateUser = async (req, res, next) => {
   console.log("🔐 Checking authentication...");
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password");
    if (!req.user) throw new Error();
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};
