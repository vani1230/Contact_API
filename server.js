import express from "express";
import mongoose from "mongoose";
import userRouter from "./Routes/user.js";
import contactRouter from "./Routes/contact.js";
import { config } from "dotenv";

// env setup
config({ path: '.env' });
mongoose
  .connect(process.env.MONGO_URL, { dbname: "Nodee" })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

const app = express();
app.use(express.json());

//user router
//@api name :- user Register
//@api method :- post
//@api endPoint :- /api/user
app.use("/api/user", userRouter);

//contact router
//@api name :- new contact
//@api method :- post
//@api endPoint :- /api/contact
app.use("/api/contact", contactRouter);

app.get("/", (req, res) => {
  res.json({
    message: "This is home Route",
  });
});

const port = process.env.PORT;
app.listen(port, () => console.log(`Your server is running on port ${port}`));
