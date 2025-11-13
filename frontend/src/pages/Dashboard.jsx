import { useEffect, useMemo, useState } from "react";
import {
  SparklesIcon,
  BeakerIcon,
  FireIcon,
  MoonIcon,
} from "@heroicons/react/24/outline";
import PageContainer from "../components/PageContainer.jsx";
import MetricCard from "../components/MetricCard.jsx";
import TrendChart from "../components/TrendChart.jsx";
import DailyStatsForm from "../components/DailyStatsForm.jsx";
import apiClient from "../services/apiClient.js";
import { useAuth } from "../context/AuthContext.jsx";

const Dashboard = () => {
  const { setUser } = useAuth();
  const [stats, setStats] = useState([]);
  const [healthScore, setHealthScore] = useState(50);
  const [loading, setLoading] = useState(true);

  const latestStat = stats[0];

  const fetchStats = async () => {
    try {
      const { data } = await apiClient.get("/stats");
      setStats(data.stats);
      setHealthScore(data.healthScore);
    } catch (error) {
      console.error("Unable to load stats", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const waterValue = latestStat?.waterIntake ?? 0;
  const calorieValue = latestStat?.calories ?? 0;
  const sleepValue = latestStat?.sleepHours ?? 0;

  const weightChart = useMemo(
    () =>
      [...stats]
        .reverse()
        .map((item) => ({ date: item.date.slice(5), weight: item.weight })),
    [stats]
  );

  const calorieChart = useMemo(
    () =>
      [...stats]
        .reverse()
        .map((item) => ({ date: item.date.slice(5), calories: item.calories })),
    [stats]
  );

  const refreshProfile = async () => {
    const { data } = await apiClient.get("/auth/me");
    setUser(data.user);
  };

  return (
    <PageContainer
      title="Your Ayurvedic Balance Dashboard"
      description="Track water intake, caloric rhythm, sleep, and weight trends while receiving ancient food wisdom tuned to your present state."
      hero="DAILY DHARMA"
    >
      {loading ? (
        <div className="flex min-h-[40vh] items-center justify-center text-ayurveda-forest">
          Gathering your Ayurvedic insights...
        </div>
      ) : (
        <div className="space-y-10">
          <div className="grid gap-6 md:grid-cols-4">
            <MetricCard
              title="Health Score"
              value={healthScore}
              unit="Balanced Harmony"
              icon={<SparklesIcon className="h-8 w-8 text-white/80" />}
              tone="forest"
            />
            <MetricCard
              title="Water Intake"
              value={`${waterValue || 0}`}
              unit="glasses"
              icon={<BeakerIcon className="h-8 w-8 text-white/80" />}
              tone="moss"
            />
            <MetricCard
              title="Calories"
              value={calorieValue || 0}
              unit="kcal"
              icon={<FireIcon className="h-8 w-8 text-white/80" />}
              tone="clay"
            />
            <MetricCard
              title="Sleep"
              value={sleepValue || 0}
              unit="hours"
              icon={<MoonIcon className="h-8 w-8 text-white/80" />}
              tone="sun"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <TrendChart
              title="Weight Harmony Trend"
              data={weightChart}
              dataKey="weight"
              color="#4F772D"
            />
            <TrendChart
              title="Caloric Rhythm"
              data={calorieChart}
              dataKey="calories"
              color="#B08968"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-[1.2fr_1fr]">
            <div className="rounded-3xl border border-ayurveda-moss/20 bg-white/90 p-6 shadow-lg">
              <h3 className="font-display text-xl text-ayurveda-forest">
                Add Today’s Sacred Stats
              </h3>
              <p className="mt-2 text-sm text-ayurveda-dark/70">
                Tuning in daily helps AnnapurnaAI refine your nourishment plan.
              </p>
              <div className="mt-5">
                <DailyStatsForm
                  onSuccess={async () => {
                    await fetchStats();
                    await refreshProfile();
                  }}
                />
              </div>
            </div>
            <div className="space-y-4 rounded-3xl border border-ayurveda-moss/20 bg-[#f7efdd] p-6 shadow-inner">
              <h3 className="font-display text-xl text-ayurveda-forest">
                Daily Reflection
              </h3>
              {latestStat ? (
                <ul className="space-y-3 text-sm text-ayurveda-dark/80">
                  <li>
                    • Water Intake: {waterValue} glasses — Hydrate with coconut
                    water or jeera tonic if needed.
                  </li>
                  <li>
                    • Calories: {calorieValue} kcal — Balance agni with light
                    soups if you feel heavy.
                  </li>
                  <li>
                    • Sleep: {sleepValue} hrs — Encourage pratyahara with warm
                    ashwagandha milk.
                  </li>
                  {latestStat.mood && (
                    <li>• Mood Notes: {latestStat.mood}</li>
                  )}
                </ul>
              ) : (
                <p className="text-sm text-ayurveda-dark/70">
                  Add your first entry to begin mindful tracking.
                </p>
              )}
            </div>
          </div>

          <div className="rounded-3xl border border-ayurveda-moss/20 bg-white/90 p-6 shadow-lg">
            <h3 className="font-display text-xl text-ayurveda-forest">
              Recent Entries
            </h3>
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left text-ayurveda-dark/60">
                    <th className="py-3 pr-4">Date</th>
                    <th className="py-3 pr-4">Water (gl)</th>
                    <th className="py-3 pr-4">Calories</th>
                    <th className="py-3 pr-4">Sleep (hrs)</th>
                    <th className="py-3 pr-4">Weight (kg)</th>
                    <th className="py-3 pr-4">Mood</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.map((stat) => (
                    <tr
                      key={stat.date}
                      className="border-t border-ayurveda-moss/10 text-ayurveda-dark/80"
                    >
                      <td className="py-3 pr-4">{stat.date}</td>
                      <td className="py-3 pr-4">{stat.waterIntake ?? "-"}</td>
                      <td className="py-3 pr-4">{stat.calories ?? "-"}</td>
                      <td className="py-3 pr-4">{stat.sleepHours ?? "-"}</td>
                      <td className="py-3 pr-4">{stat.weight ?? "-"}</td>
                      <td className="py-3 pr-4">{stat.mood || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </PageContainer>
  );
};

export default Dashboard;
