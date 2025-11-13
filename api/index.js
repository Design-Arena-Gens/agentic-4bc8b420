import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import connectDB from "./lib/connect.js";
import authRoutes from "./routes/auth.js";
import profileRoutes from "./routes/profile.js";
import statsRoutes from "./routes/stats.js";
import nutritionRoutes from "./routes/nutrition.js";
import chatbotRoutes from "./routes/chatbot.js";

dotenv.config();

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientDistPath = path.resolve(__dirname, "../frontend/dist");
const clientIndexPath = path.join(clientDistPath, "index.html");
const clientAssetsAvailable = fs.existsSync(clientIndexPath);

const allowedOrigins = process.env.CLIENT_ORIGIN
  ? process.env.CLIENT_ORIGIN.split(",")
  : ["http://localhost:5173"];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);
app.use(express.json());
app.use(morgan("dev"));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/stats", statsRoutes);
app.use("/api/nutrition", nutritionRoutes);
app.use("/api/chatbot", chatbotRoutes);

if (clientAssetsAvailable) {
  app.use(
    express.static(clientDistPath, {
      maxAge: "1d",
      index: false,
    })
  );

  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/api/")) {
      return next();
    }
    return res.sendFile(clientIndexPath);
  });
}

app.use((err, _req, res, _next) => {
  console.error(err);
  res
    .status(err.status || 500)
    .json({ message: err.message || "Internal server error" });
});

const port = process.env.PORT || 4000;

if (!process.env.VERCEL && process.env.NODE_ENV !== "test") {
  connectDB()
    .then(() => {
      app.listen(port, () => {
        console.log(`AnnapurnaAI API running on port ${port}`);
      });
    })
    .catch((error) => {
      console.error("Database connection failed:", error);
      process.exit(1);
    });
}

export default app;
