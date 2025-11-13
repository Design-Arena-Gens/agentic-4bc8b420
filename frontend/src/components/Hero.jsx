import { Link } from "react-router-dom";

const Hero = () => (
  <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ayurveda-forest via-ayurveda-moss to-ayurveda-dark px-6 py-16 text-white shadow-2xl">
    <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
      <div className="max-w-xl">
        <p className="inline-flex items-center rounded-full border border-white/30 px-4 py-1 text-xs uppercase tracking-[0.3em] text-white/80">
          Ancient Wisdom • Modern Living
        </p>
        <h1 className="mt-6 font-display text-4xl leading-snug md:text-5xl">
          Discover Ancient Foods for Modern Health
        </h1>
        <p className="mt-4 text-lg text-white/80">
          AnnapurnaAI recommends mindful meals, herbal remedies, and daily
          rituals curated from Ayurveda—tailored to your unique body and goals.
        </p>
        <div className="mt-8 flex flex-col gap-3 text-sm md:flex-row">
          <Link
            to="/signup"
            className="rounded-full bg-white px-6 py-3 font-semibold text-ayurveda-forest transition hover:bg-ayurveda-sun hover:text-ayurveda-dark"
          >
            Begin Your Wellness Journey
          </Link>
          <Link
            to="/recommendations"
            className="rounded-full border border-white/60 px-6 py-3 text-white transition hover:bg-white/10"
          >
            Explore Ancient Foods
          </Link>
        </div>
      </div>
      <div className="relative">
        <img
          src="https://images.unsplash.com/photo-1484980972926-edee96e0960d?auto=format&fit=crop&w=600&q=80"
          alt="Traditional Indian meal"
          className="h-[300px] w-[300px] rounded-full object-cover shadow-[0_25px_60px_rgba(0,0,0,0.35)] md:h-[360px] md:w-[360px]"
        />
        <div className="absolute -bottom-8 left-1/2 w-[260px] -translate-x-1/2 rounded-3xl bg-white/90 p-5 text-ayurveda-dark shadow-2xl backdrop-blur">
          <p className="text-sm font-semibold text-ayurveda-forest">
            Daily Ritual
          </p>
          <p className="text-xs text-ayurveda-dark/70">
            Start your morning with warm cumin-lemon water to awaken digestion
            and soothe the senses.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
