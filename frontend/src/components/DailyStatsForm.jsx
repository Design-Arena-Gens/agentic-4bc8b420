import { useState } from "react";
import apiClient from "../services/apiClient";

const defaultForm = {
  waterIntake: "",
  calories: "",
  sleepHours: "",
  weight: "",
  mood: "",
};

const DailyStatsForm = ({ onSuccess }) => {
  const [form, setForm] = useState(defaultForm);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      const payload = {
        waterIntake: form.waterIntake ? Number(form.waterIntake) : undefined,
        calories: form.calories ? Number(form.calories) : undefined,
        sleepHours: form.sleepHours ? Number(form.sleepHours) : undefined,
        weight: form.weight ? Number(form.weight) : undefined,
        mood: form.mood || undefined,
      };
      await apiClient.post("/stats", payload);
      setMessage({ type: "success", text: "Your daily progress is saved." });
      setForm(defaultForm);
      onSuccess?.();
    } catch (error) {
      const text =
        error.response?.data?.message || "Unable to save stats right now.";
      setMessage({ type: "error", text });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-1 text-sm text-ayurveda-dark/80">
          Water Intake (glasses)
          <input
            type="number"
            name="waterIntake"
            min="0"
            step="0.5"
            value={form.waterIntake}
            onChange={handleChange}
            className="rounded-xl border border-ayurveda-moss/30 bg-white px-4 py-2 outline-none focus:border-ayurveda-forest focus:ring-2 focus:ring-ayurveda-forest/30"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm text-ayurveda-dark/80">
          Calories Consumed
          <input
            type="number"
            name="calories"
            min="0"
            value={form.calories}
            onChange={handleChange}
            className="rounded-xl border border-ayurveda-moss/30 bg-white px-4 py-2 outline-none focus:border-ayurveda-forest focus:ring-2 focus:ring-ayurveda-forest/30"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm text-ayurveda-dark/80">
          Sleep Hours
          <input
            type="number"
            name="sleepHours"
            min="0"
            step="0.5"
            value={form.sleepHours}
            onChange={handleChange}
            className="rounded-xl border border-ayurveda-moss/30 bg-white px-4 py-2 outline-none focus:border-ayurveda-forest focus:ring-2 focus:ring-ayurveda-forest/30"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm text-ayurveda-dark/80">
          Weight (kg)
          <input
            type="number"
            name="weight"
            min="0"
            step="0.1"
            value={form.weight}
            onChange={handleChange}
            className="rounded-xl border border-ayurveda-moss/30 bg-white px-4 py-2 outline-none focus:border-ayurveda-forest focus:ring-2 focus:ring-ayurveda-forest/30"
          />
        </label>
      </div>
      <label className="flex flex-col gap-1 text-sm text-ayurveda-dark/80">
        Mood or Notes
        <input
          type="text"
          name="mood"
          value={form.mood}
          onChange={handleChange}
          placeholder="E.g., Calm after pranayama"
          className="rounded-xl border border-ayurveda-moss/30 bg-white px-4 py-2 outline-none focus:border-ayurveda-forest focus:ring-2 focus:ring-ayurveda-forest/30"
        />
      </label>
      {message && (
        <p
          className={`text-sm ${
            message.type === "success"
              ? "text-ayurveda-forest"
              : "text-red-600"
          }`}
        >
          {message.text}
        </p>
      )}
      <div className="flex items-center justify-end gap-3">
        <button
          type="submit"
          disabled={loading}
          className="rounded-full bg-ayurveda-forest px-6 py-2 text-sm font-semibold text-white transition hover:bg-ayurveda-dark disabled:cursor-not-allowed disabled:bg-ayurveda-forest/60"
        >
          {loading ? "Saving..." : "Save Today’s Stats"}
        </button>
      </div>
    </form>
  );
};

export default DailyStatsForm;
