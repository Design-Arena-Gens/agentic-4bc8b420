import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import PageContainer from "../components/PageContainer.jsx";

const Signup = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
    gender: "prefer-not-to-say",
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await signup({ ...form, age: Number(form.age) });
      navigate("/profile-setup");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to sign up right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageContainer
      title="Begin Your Tailored Ayurveda Journey"
      description="Share a few details so AnnapurnaAI can attune ancient nourishment to your unique constitution."
      hero="SACRED BEGINNINGS"
    >
      <div className="mx-auto max-w-xl rounded-3xl border border-ayurveda-moss/20 bg-white/90 p-8 shadow-[0_25px_60px_rgba(47,82,51,0.18)]">
        <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
          <label className="text-sm font-medium text-ayurveda-dark/70 md:col-span-2">
            Full Name
            <input
              type="text"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-ayurveda-moss/30 bg-white px-4 py-3 outline-none focus:border-ayurveda-forest focus:ring-2 focus:ring-ayurveda-forest/30"
            />
          </label>
          <label className="text-sm font-medium text-ayurveda-dark/70 md:col-span-2">
            Email
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-ayurveda-moss/30 bg-white px-4 py-3 outline-none focus:border-ayurveda-forest focus:ring-2 focus:ring-ayurveda-forest/30"
            />
          </label>
          <label className="text-sm font-medium text-ayurveda-dark/70">
            Age
            <input
              type="number"
              name="age"
              min="13"
              required
              value={form.age}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-ayurveda-moss/30 bg-white px-4 py-3 outline-none focus:border-ayurveda-forest focus:ring-2 focus:ring-ayurveda-forest/30"
            />
          </label>
          <label className="text-sm font-medium text-ayurveda-dark/70">
            Gender
            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-ayurveda-moss/30 bg-white px-4 py-3 outline-none focus:border-ayurveda-forest focus:ring-2 focus:ring-ayurveda-forest/30"
            >
              <option value="female">Female</option>
              <option value="male">Male</option>
              <option value="non-binary">Non-Binary</option>
              <option value="prefer-not-to-say">Prefer not to say</option>
            </select>
          </label>
          <label className="text-sm font-medium text-ayurveda-dark/70 md:col-span-2">
            Password
            <input
              type="password"
              name="password"
              minLength={6}
              required
              value={form.password}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-ayurveda-moss/30 bg-white px-4 py-3 outline-none focus:border-ayurveda-forest focus:ring-2 focus:ring-ayurveda-forest/30"
            />
          </label>
          {error && (
            <p className="md:col-span-2 text-sm text-red-600">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="md:col-span-2 rounded-full bg-ayurveda-forest px-6 py-3 text-sm font-semibold text-white transition hover:bg-ayurveda-dark disabled:cursor-not-allowed disabled:bg-ayurveda-forest/60"
          >
            {loading ? "Creating your account..." : "Create Account"}
          </button>
        </form>
      </div>
    </PageContainer>
  );
};

export default Signup;
