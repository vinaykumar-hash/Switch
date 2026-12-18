import express from "express";
import dotenv from "dotenv";
import imageEditorRoutes from "./routes/imageEditorRoutes.js";
import tempAvatarRoutes from "./routes/TempAvatarRoutes.js";
import clothGeneratorRoutes from "./routes/clothGeneratorRoutes.js";
import myGenerationsRoutes from "./routes/myGenerationsRoutes.js";
import promptOptimizerRoutes from "./routes/promptOptimizerRoutes.js";
import artStyleRoutes from "./routes/artStyleRoutes.js";
dotenv.config();
import cors from 'cors';
const app = express();
app.use(express.json());
const allowedOrigins = new Set([
  "http://localhost:5173",
  "https://nanoapp.onrender.com",
  "https://switchstyle.app",
  "https://nanofashion-beta.vercel.app",
  process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`,
  ...((process.env.ALLOWED_ORIGINS || "").split(",").map((origin) => origin.trim()))
].filter(Boolean));
app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.has(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
}));
app.get("/", (req, res) => res.send(" Nano Banana API is running..."));

app.use("/api/gemini", imageEditorRoutes);
app.use("/api/temp", tempAvatarRoutes);
app.use("/api/gemini", clothGeneratorRoutes);
app.use("/api/gemini", myGenerationsRoutes);
app.use("/api/gemini", promptOptimizerRoutes);
app.use("/api/gemini", artStyleRoutes);
export default app;
