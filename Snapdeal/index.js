import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import MainRouter from "./routes/index.js";
import cors from "cors";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
    credentials: true,
  }),
);
app.use(express.json());

app.get("/", (req, res) => {
  res.send("hello from backend.");
});

app.use("/api", MainRouter);

mongoose.connect(process.env.MONGODBURL).then(() => {
  console.log("database connected");
});

app.listen(8000, () => console.log("server is running on the port 8000"));