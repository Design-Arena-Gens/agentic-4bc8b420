import mongoose from "mongoose";

const dailyStatSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    date: {
      type: String,
      required: true,
    },
    waterIntake: { type: Number, default: 0 },
    calories: { type: Number, default: 0 },
    sleepHours: { type: Number, default: 0 },
    weight: { type: Number },
    mood: { type: String },
  },
  { timestamps: true }
);

dailyStatSchema.index({ user: 1, date: 1 }, { unique: true });

const DailyStat =
  mongoose.models.DailyStat || mongoose.model("DailyStat", dailyStatSchema);

export default DailyStat;
