import { Router } from "express";
import authMiddleware from "../middleware/auth.js";
import connectDB from "../lib/connect.js";
import { foods } from "../data/foods.js";
import { remedies } from "../data/remedies.js";

const router = Router();

router.post("/", authMiddleware, async (req, res) => {
  await connectDB();
  const { message } = req.body;
  const cleaned = (message || "").toLowerCase();
  const diseases = req.user.profile?.diseases || [];

  let suggestions = [];

  if (cleaned.includes("immune") || cleaned.includes("immunity")) {
    suggestions.push(
      "Try Amla Tulsi Immunity Shot in the morning and Moringa Immunity Soup for lunch."
    );
  }

  if (cleaned.includes("sleep")) {
    suggestions.push(
      "Wind down with Ashwagandha Night Tonic and dim lights an hour before sleep."
    );
  }

  diseases.forEach((disease) => {
    const match = foods.find((item) => item.diseases.includes(disease));
    if (match) {
      suggestions.push(
        `For ${disease}, consider ${match.name}. It ${match.description.toLowerCase()}`
      );
    }
  });

  if (!suggestions.length) {
    const randomFood = foods[Math.floor(Math.random() * foods.length)];
    const randomRemedy = remedies[Math.floor(Math.random() * remedies.length)];
    suggestions = [
      `Explore ${randomFood.name}: ${randomFood.description}`,
      `Remedy: ${randomRemedy.title} – ${randomRemedy.description}`,
    ];
  }

  res.json({
    response: suggestions.join(" "),
    timestamp: new Date().toISOString(),
  });
});

export default router;
