import { Router } from "express";
import connectDB from "../lib/connect.js";
import authMiddleware from "../middleware/auth.js";
import { foods } from "../data/foods.js";
import { remedies } from "../data/remedies.js";

const router = Router();

router.get("/foods", (_req, res) => {
  res.json({ foods });
});

router.get("/foods/recommendations", authMiddleware, async (req, res) => {
  await connectDB();
  const diseases = req.user.profile?.diseases || [];

  const matches = foods.filter((food) => {
    if (!diseases.length) return true;
    return food.diseases.some((item) => diseases.includes(item));
  });

  res.json({
    diseases,
    recommendations: matches.length ? matches : foods.slice(0, 4),
  });
});

router.get("/remedy", (_req, res) => {
  const remedy = remedies[Math.floor(Math.random() * remedies.length)];
  res.json({ remedy });
});

router.get("/remedies", (_req, res) => {
  res.json({ remedies });
});

export default router;
