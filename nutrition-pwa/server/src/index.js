import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
// import mongoose from "mongoose";
// import recommendationRouter from "./routes/recommendation.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
connectDB();

app.get("/api/health", (_, res) => res.json({ ok: true }));
app.get("/", (req, res) => {
  res.json({
    message: "Nutrition PWA API is running",
  });
});
// app.use("/api/recommendation", recommendationRouter);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
