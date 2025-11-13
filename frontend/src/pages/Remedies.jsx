import { useEffect, useMemo, useState } from "react";
import PageContainer from "../components/PageContainer.jsx";
import RemedyCard from "../components/RemedyCard.jsx";
import apiClient from "../services/apiClient.js";

const Remedies = () => {
  const [remedies, setRemedies] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const fetchRemedies = async () => {
      try {
        const { data } = await apiClient.get("/nutrition/remedies");
        setRemedies(data.remedies);
      } catch (error) {
        console.error("Unable to load remedies", error);
      }
    };
    fetchRemedies();
  }, []);

  const filtered = useMemo(() => {
    const lower = query.toLowerCase();
    return remedies.filter(
      (remedy) =>
        remedy.title.toLowerCase().includes(lower) ||
        remedy.description.toLowerCase().includes(lower) ||
        remedy.focus.some((f) => f.toLowerCase().includes(lower))
    );
  }, [remedies, query]);

  return (
    <PageContainer
      title="Ayurvedic Remedies & Rituals"
      description="Explore curated herbal practices and daily rituals to align your doshas, soothe ailments, and awaken prana."
      hero="HERBAL APOTHECARY"
    >
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search for a condition or ritual..."
          className="w-full max-w-md rounded-full border border-ayurveda-moss/30 bg-white px-5 py-3 text-sm text-ayurveda-dark outline-none focus:border-ayurveda-forest focus:ring-2 focus:ring-ayurveda-forest/30"
        />
        <p className="text-sm text-ayurveda-dark/60">
          {filtered.length} {filtered.length === 1 ? "remedy" : "remedies"} found
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((remedy) => (
          <RemedyCard key={remedy.id} remedy={remedy} />
        ))}
      </div>
    </PageContainer>
  );
};

export default Remedies;
