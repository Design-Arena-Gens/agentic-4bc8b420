import { useEffect, useMemo, useState } from "react";
import PageContainer from "../components/PageContainer.jsx";
import FoodCard from "../components/FoodCard.jsx";
import apiClient from "../services/apiClient.js";
import { useAuth } from "../context/AuthContext.jsx";

const FoodRecommendations = () => {
  const { user } = useAuth();
  const [foods, setFoods] = useState([]);
  const [selectedDisease, setSelectedDisease] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const { data } = await apiClient.get("/nutrition/foods");
        setFoods(data.foods);
      } catch (error) {
        console.error("Unable to load foods", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFoods();
  }, []);

  const diseaseOptions = useMemo(() => {
    const set = new Set();
    foods.forEach((food) => food.diseases.forEach((d) => set.add(d)));
    return Array.from(set);
  }, [foods]);

  const filteredFoods = useMemo(() => {
    if (!selectedDisease) {
      return foods;
    }
    return foods.filter((food) => food.diseases.includes(selectedDisease));
  }, [foods, selectedDisease]);

  useEffect(() => {
    if (!selectedDisease && user?.profile?.diseases?.length) {
      setSelectedDisease(user.profile.diseases[0]);
    }
  }, [selectedDisease, user]);

  return (
    <PageContainer
      title="Ayurvedic Food Recommendations"
      description="Select a condition or imbalance to reveal foods that realign your doshas and nurture well-being."
      hero="SACRED FOODS"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-3">
          <select
            value={selectedDisease}
            onChange={(event) => setSelectedDisease(event.target.value)}
            className="rounded-full border border-ayurveda-moss/30 bg-white px-5 py-3 text-sm text-ayurveda-dark outline-none focus:border-ayurveda-forest focus:ring-2 focus:ring-ayurveda-forest/30"
          >
            <option value="">All Conditions</option>
            {diseaseOptions.map((option) => (
              <option key={option} value={option}>
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </option>
            ))}
          </select>
          <button
            onClick={() => setSelectedDisease("")}
            className="rounded-full border border-ayurveda-forest px-5 py-3 text-sm font-semibold text-ayurveda-forest transition hover:bg-ayurveda-forest hover:text-white"
          >
            Clear Filter
          </button>
        </div>
        {user?.profile?.diseases?.length ? (
          <p className="text-sm text-ayurveda-dark/70">
            Your focus areas:{" "}
            <span className="font-semibold text-ayurveda-forest">
              {user.profile.diseases.join(", ")}
            </span>
          </p>
        ) : (
          <p className="text-sm text-ayurveda-dark/60">
            Update your profile to receive personalised filters.
          </p>
        )}
      </div>

      {loading ? (
        <div className="mt-10 text-center text-ayurveda-forest">
          Brewing recommendations...
        </div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filteredFoods.map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>
      )}
    </PageContainer>
  );
};

export default FoodRecommendations;
