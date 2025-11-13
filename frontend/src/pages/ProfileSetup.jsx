import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import PageContainer from "../components/PageContainer.jsx";
import apiClient from "../services/apiClient.js";
import { useAuth } from "../context/AuthContext.jsx";

const diseaseOptions = [
  "diabetes",
  "hypertension",
  "digestive issues",
  "arthritis",
  "pcos",
  "asthma",
  "skin disorders",
  "anemia",
  "obesity",
  "stress",
  "insomnia",
];

const activityOptions = [
  { value: "sedentary", label: "Sedentary (desk work, little exercise)" },
  { value: "light", label: "Light (1-3 workouts per week)" },
  { value: "moderate", label: "Moderate (3-5 workouts per week)" },
  { value: "active", label: "Active (daily activity)" },
  { value: "very_active", label: "Very Active (intensive training)" },
];

const ProfileSetup = () => {
  const navigate = useNavigate();
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({
    height: user?.profile?.height || "",
    weight: user?.profile?.weight || "",
    activityLevel: user?.profile?.activityLevel || "moderate",
    diseases: user?.profile?.diseases || [],
    herbalPreference: user?.profile?.herbalPreference || "balanced",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const diseaseMap = useMemo(() => new Set(form.diseases), [form.diseases]);

  const toggleDisease = (value) => {
    setForm((prev) => {
      const selected = new Set(prev.diseases);
      if (selected.has(value)) {
        selected.delete(value);
      } else {
        selected.add(value);
      }
      return { ...prev, diseases: Array.from(selected) };
    });
  };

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
        ...form,
        height: Number(form.height),
        weight: Number(form.weight),
      };
      const { data } = await apiClient.put("/profile", payload);
      setUser((prev) => ({
        ...prev,
        profile: data.profile,
        profileCompleted: data.profileCompleted,
      }));
      setMessage({ type: "success", text: "Profile saved. Welcome to your dashboard!" });
      navigate("/dashboard");
    } catch (error) {
      setMessage({
        type: "error",
        text: error.response?.data?.message || "Unable to save profile.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageContainer
      title="Complete Your Ayurvedic Constitution"
      description="Share measurements, lifestyle, and current imbalances so we can personalise foods, rituals, and remedies."
      hero="PROFILE RITUAL"
    >
      <div className="mx-auto max-w-3xl rounded-3xl border border-ayurveda-moss/20 bg-white/95 p-8 shadow-[0_30px_70px_rgba(47,82,51,0.18)]">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <label className="text-sm font-medium text-ayurveda-dark/70">
              Height (cm)
              <input
                type="number"
                name="height"
                min="100"
                max="230"
                required
                value={form.height}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border border-ayurveda-moss/30 bg-white px-4 py-3 outline-none focus:border-ayurveda-forest focus:ring-2 focus:ring-ayurveda-forest/30"
              />
            </label>
            <label className="text-sm font-medium text-ayurveda-dark/70">
              Weight (kg)
              <input
                type="number"
                name="weight"
                min="30"
                max="200"
                required
                value={form.weight}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border border-ayurveda-moss/30 bg-white px-4 py-3 outline-none focus:border-ayurveda-forest focus:ring-2 focus:ring-ayurveda-forest/30"
              />
            </label>
          </div>

          <div>
            <label className="text-sm font-medium text-ayurveda-dark/70">
              Activity Level
            </label>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              {activityOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({ ...prev, activityLevel: option.value }))
                  }
                  className={`rounded-2xl border px-4 py-3 text-left text-sm transition ${
                    form.activityLevel === option.value
                      ? "border-ayurveda-forest bg-ayurveda-forest/10 text-ayurveda-forest"
                      : "border-ayurveda-moss/30 bg-white text-ayurveda-dark/70 hover:border-ayurveda-forest/40"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-ayurveda-dark/70">
              Lifestyle or Diagnosed Conditions
            </p>
            <div className="mt-3 grid gap-3 md:grid-cols-3">
              {diseaseOptions.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleDisease(item)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                    diseaseMap.has(item)
                      ? "bg-ayurveda-forest text-white"
                      : "border border-ayurveda-moss/30 bg-white text-ayurveda-dark/70 hover:bg-ayurveda-sand"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-ayurveda-dark/70">
              Herbal Preference
              <select
                name="herbalPreference"
                value={form.herbalPreference}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border border-ayurveda-moss/30 bg-white px-4 py-3 outline-none focus:border-ayurveda-forest focus:ring-2 focus:ring-ayurveda-forest/30"
              >
                <option value="balanced">Balanced Selection</option>
                <option value="cooling">Cooling Herbs (Pitta soothing)</option>
                <option value="warming">Warming Herbs (Vata + Kapha)</option>
                <option value="detox">Detoxifying & Cleansing</option>
              </select>
            </label>
          </div>

          {message && (
            <div
              className={`rounded-2xl px-4 py-3 text-sm ${
                message.type === "success"
                  ? "bg-ayurveda-forest/10 text-ayurveda-forest"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {message.text}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-ayurveda-forest px-6 py-3 text-sm font-semibold text-white transition hover:bg-ayurveda-dark disabled:cursor-not-allowed disabled:bg-ayurveda-forest/60"
          >
            {loading ? "Saving sacred profile..." : "Save Profile & Continue"}
          </button>
        </form>
      </div>
    </PageContainer>
  );
};

export default ProfileSetup;
