import { Router } from "express";
import connectDB from "../lib/connect.js";
import authMiddleware from "../middleware/auth.js";
import User from "../models/User.js";

const router = Router();

router.use(authMiddleware);

router.get("/", async (req, res) => {
  await connectDB();
  const user = await User.findById(req.user._id);
  res.json({ profile: user.profile, profileCompleted: user.profileCompleted });
});

router.put("/", async (req, res) => {
  await connectDB();
  const { height, weight, activityLevel, diseases, herbalPreference } = req.body;

  const updated = await User.findByIdAndUpdate(
    req.user._id,
    {
      profile: {
        height,
        weight,
        activityLevel,
        diseases,
        herbalPreference,
      },
      profileCompleted: true,
    },
    { new: true }
  );

  res.json({
    message: "Profile updated",
    profile: updated.profile,
    profileCompleted: updated.profileCompleted,
  });
});

export default router;
