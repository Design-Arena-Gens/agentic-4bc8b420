import { Router } from "express";
import connectDB from "../lib/connect.js";
import authMiddleware from "../middleware/auth.js";
import DailyStat from "../models/DailyStat.js";
import { calculateHealthScore } from "../utils/healthScore.js";

const router = Router();

router.use(authMiddleware);

router.get("/", async (req, res) => {
  await connectDB();
  const stats = await DailyStat.find({ user: req.user._id })
    .sort({ date: -1 })
    .limit(14);

  const latestStat = stats[0] || null;
  const healthScore = calculateHealthScore(req.user.profile, latestStat);

  res.json({ stats, healthScore });
});

router.post("/", async (req, res) => {
  await connectDB();
  const { waterIntake, calories, sleepHours, weight, mood } = req.body;
  const date = new Date().toISOString().split("T")[0];

  const update = {};
  if (waterIntake !== undefined) update.waterIntake = waterIntake;
  if (calories !== undefined) update.calories = calories;
  if (sleepHours !== undefined) update.sleepHours = sleepHours;
  if (weight !== undefined) update.weight = weight;
  if (mood !== undefined) update.mood = mood;

  const entry = await DailyStat.findOneAndUpdate(
    { user: req.user._id, date },
    update,
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  res.status(201).json({ message: "Daily stats updated", stat: entry });
});

export default router;
