import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import PageContainer from "../components/PageContainer.jsx";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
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
      const user = await login(form);
      navigate(user.profileCompleted ? "/dashboard" : "/profile-setup");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to login right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageContainer
      title="Welcome Back to Your Healing Rituals"
      description="Log in to continue your dosha-aligned nourishment with AnnapurnaAI."
      hero="AUTHENTIC CONNECTION"
    >
      <div className="mx-auto max-w-md rounded-3xl border border-ayurveda-moss/20 bg-white/90 p-8 shadow-[0_25px_60px_rgba(47,82,51,0.18)]">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-sm font-medium text-ayurveda-dark/70">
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
          </div>
          <div>
            <label className="text-sm font-medium text-ayurveda-dark/70">
              Password
              <input
                type="password"
                name="password"
                required
                value={form.password}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border border-ayurveda-moss/30 bg-white px-4 py-3 outline-none focus:border-ayurveda-forest focus:ring-2 focus:ring-ayurveda-forest/30"
              />
            </label>
          </div>
          {error && (
            <p className="text-sm text-red-600">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-ayurveda-forest px-6 py-3 text-sm font-semibold text-white transition hover:bg-ayurveda-dark disabled:cursor-not-allowed disabled:bg-ayurveda-forest/60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-ayurveda-dark/70">
          New to AnnapurnaAI?{" "}
          <Link to="/signup" className="font-semibold text-ayurveda-forest">
            Create your account
          </Link>
        </p>
      </div>
    </PageContainer>
  );
};

export default Login;
