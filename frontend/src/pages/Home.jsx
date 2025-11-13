import { useEffect, useState } from "react";
import Hero from "../components/Hero.jsx";
import FoodCard from "../components/FoodCard.jsx";
import RemedyCard from "../components/RemedyCard.jsx";
import apiClient from "../services/apiClient.js";

const Home = () => {
  const [featuredFoods, setFeaturedFoods] = useState([]);
  const [remedy, setRemedy] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const [{ data: foodData }, { data: remedyData }] = await Promise.all([
          apiClient.get("/nutrition/foods"),
          apiClient.get("/nutrition/remedy"),
        ]);
        setFeaturedFoods(foodData.foods.slice(0, 3));
        setRemedy(remedyData.remedy);
      } catch (error) {
        console.error("Unable to fetch home data", error);
      }
    };
    load();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-ayurveda-sand via-[#f7efdd] to-white">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <Hero />

        <section className="mt-16">
          <div className="text-center md:text-left">
            <p className="leaf-divider mx-auto text-xs tracking-[0.6em] text-ayurveda-dark/60 md:mx-0">
              ANCIENT FOODS
            </p>
            <h2 className="section-heading">Featured Ayurvedic Foods</h2>
            <p className="mx-auto max-w-3xl text-sm text-ayurveda-dark/70 md:mx-0">
              Seasonal ingredients and sattvic preparations to balance the
              doshas. Each dish is chosen for its nourishing and medicinal
              qualities rooted in Indian culinary heritage.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredFoods.map((food) => (
              <FoodCard food={food} key={food.id} />
            ))}
          </div>
        </section>

        {remedy && (
          <section className="mt-20 rounded-3xl bg-[radial-gradient(circle_at_top_right,_rgba(47,82,51,0.15),_transparent_50%),_rgba(255,255,255,0.9)] p-10 shadow-[0_30px_70px_rgba(47,82,51,0.2)]">
            <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-center">
              <div>
                <p className="leaf-divider text-xs tracking-[0.6em] text-ayurveda-dark/60">
                  REMEDY OF THE DAY
                </p>
                <h2 className="section-heading">Holistic Healing Focus</h2>
                <p className="text-sm text-ayurveda-dark/70">
                  Inspired by ancient vaidyas, today’s ritual harmonises mind,
                  body, and breath. Invoke calm with mindful preparation and slow
                  sipping.
                </p>
              </div>
              <RemedyCard remedy={remedy} />
            </div>
          </section>
        )}

        <section className="mt-20 rounded-3xl border border-ayurveda-moss/20 bg-white/90 p-10 shadow-lg">
          <div className="grid gap-6 md:grid-cols-3">
            <div>
              <h3 className="font-display text-xl text-ayurveda-forest">
                About Ayurveda
              </h3>
              <p className="mt-3 text-sm text-ayurveda-dark/70">
                Ayurveda is a 5000-year-old holistic science aligning diet,
                herbs, sleep, and lifestyle to balance the doshas—Vata, Pitta,
                and Kapha. AnnapurnaAI curates this ancient wisdom for a modern
                rhythm.
              </p>
            </div>
            <div>
              <h3 className="font-display text-xl text-ayurveda-forest">
                Guiding Principles
              </h3>
              <ul className="mt-3 space-y-3 text-sm text-ayurveda-dark/70">
                <li>• Satva: cultivate purity in food and thought.</li>
                <li>• Dinacharya: honour daily rituals and sleep cycles.</li>
                <li>• Bhojana Vidhi: eat with reverence and mindful chewing.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-display text-xl text-ayurveda-forest">
                Personalized Nourishment
              </h3>
              <p className="mt-3 text-sm text-ayurveda-dark/70">
                Your recommendations evolve with your health stats, creating
                balance through dosha-friendly meals, hydration, and rest.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
