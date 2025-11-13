const Footer = () => (
  <footer className="mt-16 border-t border-ayurveda-moss/30 bg-[#e7dbc3]">
    <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="font-display text-lg text-ayurveda-forest">
          AnnapurnaAI
        </p>
        <p className="text-sm text-ayurveda-dark/70">
          Ancient wisdom, lovingly crafted for modern wellbeing.
        </p>
      </div>
      <div className="flex flex-col text-sm text-ayurveda-dark/70 md:flex-row md:items-center md:gap-6">
        <span>© {new Date().getFullYear()} AnnapurnaAI. All rights reserved.</span>
        <span className="hidden md:inline">•</span>
        <span>Crafted with Ayurvedic balance.</span>
      </div>
    </div>
  </footer>
);

export default Footer;
