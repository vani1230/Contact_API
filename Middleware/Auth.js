import jwt from "jsonwebtoken";
import { User } from "../Models/User.js";

export const isAuthenticated = async (req, res, next) => {
  const token = req.header("Auth");
  if (!token) return res.json({ message: "Login First", success: true });
  console.log("check token", token);

  const decode = jwt.verify(token, process.env.JWT);
  console.log("token data", decode);
  const id = decode.userID;
  const user = await User.findOne(id);
  if (!present) res.json({ message: "user not find", message: false });
  req.user = user
  next()
};
