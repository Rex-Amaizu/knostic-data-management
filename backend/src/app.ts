import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import path from "path";
import uploadRoutes from "./routes/upload.routes";
import dataRoutes from "./routes/data.routes";
import { requireSession } from "./middleware/session.middleware";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

console.log("mongourl", process.env.MONGODB_URI);

mongoose
  .connect(process.env.MONGODB_URI || "")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.use(express.static(path.join(__dirname, "../../frontend/out")));

app.use("/api", uploadRoutes);
app.use("/api/data", requireSession, dataRoutes);

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../../frontend/out/index.html"));
});

export default app;
