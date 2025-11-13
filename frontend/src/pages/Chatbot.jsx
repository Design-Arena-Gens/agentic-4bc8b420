import { useState } from "react";
import PageContainer from "../components/PageContainer.jsx";
import apiClient from "../services/apiClient.js";

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Namaste. I am your AnnapurnaAI guide. Share how you feel, and I will suggest foods, herbs, or rituals.",
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = {
      role: "user",
      text: input.trim(),
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const { data } = await apiClient.post("/chatbot", {
        message: userMessage.text,
      });
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: data.response,
          timestamp: data.timestamp,
        },
      ]);
    } catch (error) {
      console.error("Chatbot request failed", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: "I am unable to connect to the herbal archives right now. Please try again soon.",
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageContainer
      title="AnnapurnaAI Chat Guide"
      description="Seek gentle guidance on meals, herbs, and daily rituals. Share your state of mind or body, and receive Ayurvedic suggestions."
      hero="WISE COUNSEL"
    >
      <div className="grid gap-6 md:grid-cols-[1fr_300px]">
        <div className="flex h-[520px] flex-col overflow-hidden rounded-3xl border border-ayurveda-moss/20 bg-white/95 shadow-lg">
          <div className="flex-1 space-y-4 overflow-y-auto px-6 py-6">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`max-w-[80%] rounded-3xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === "bot"
                    ? "bg-ayurveda-forest/10 text-ayurveda-forest"
                    : "ml-auto bg-ayurveda-forest text-white"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>
          <form
            onSubmit={handleSubmit}
            className="border-t border-ayurveda-moss/20 p-4"
          >
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Describe how you feel today..."
                className="flex-1 rounded-full border border-ayurveda-moss/30 bg-white px-4 py-3 text-sm text-ayurveda-dark outline-none focus:border-ayurveda-forest focus:ring-2 focus:ring-ayurveda-forest/30"
              />
              <button
                type="submit"
                disabled={loading}
                className="rounded-full bg-ayurveda-forest px-5 py-3 text-sm font-semibold text-white transition hover:bg-ayurveda-dark disabled:cursor-not-allowed disabled:bg-ayurveda-forest/60"
              >
                {loading ? "..." : "Send"}
              </button>
            </div>
          </form>
        </div>
        <aside className="rounded-3xl border border-ayurveda-moss/20 bg-[#f7efdd] p-6 shadow-inner">
          <h3 className="font-display text-xl text-ayurveda-forest">
            Conversation Prompts
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-ayurveda-dark/70">
            <li>• “I feel heavy after meals, what should I eat?”</li>
            <li>• “Suggest a night ritual for better sleep.”</li>
            <li>• “How can I ease joint stiffness today?”</li>
            <li>• “What breakfast supports blood sugar balance?”</li>
          </ul>
        </aside>
      </div>
    </PageContainer>
  );
};

export default Chatbot;
