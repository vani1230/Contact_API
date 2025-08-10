import { User } from "../Models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const userController = async (req, res) => {
  const { name, email, password } = req.body;
  const oldUser = await User.findOne({ email: email });
  // console.log("User User",oldUser)
  if (name == "" || email == "" || password == "")
    return res.json({ message: "All feilds are required" });
  else if (oldUser) return res.json({ message: "Already Existed User" });
  const hashPassword = await bcrypt.hash(password, 10);
  let user = await User.create({
    name: name,
    email: email,
    password: hashPassword,
  });
  res.json({ message: "user Creted Successfully", success: true, user });
};

export const loginController = async (req, res) => {
  const { email, password } = req.body;
  const oldUser = await User.findOne({ email: email });
  if (email == "" || password == "")
    return res.json({ message: "All feilds are required" });
  else if (!oldUser) return res.json({ message: "User Not exist" });
  const validPassword = await bcrypt.compare(password, oldUser.password);
  if (!validPassword)
    return res.json({ message: "invalid Password", success: false });

  // jwt.io website mei jaake agr copy paste krenge token we get the user details
  const token = jwt.sign({ userID: oldUser._id }, process.env.JWT, {
    expiresIn: "1d",
  });
  res.json({ message: `welcome ${oldUser.name}`, token, success: true });
};
