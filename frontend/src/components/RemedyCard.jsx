const RemedyCard = ({ remedy }) => (
  <div className="flex flex-col gap-3 rounded-3xl border border-ayurveda-moss/20 bg-white/90 p-6 shadow-xl">
    <div>
      <h3 className="font-display text-xl text-ayurveda-forest">
        {remedy.title}
      </h3>
      <p className="mt-2 text-sm text-ayurveda-dark/80">{remedy.description}</p>
    </div>
    <div className="flex flex-wrap gap-2">
      {remedy.focus.map((item) => (
        <span
          key={item}
          className="rounded-full bg-ayurveda-sand px-3 py-1 text-xs uppercase tracking-wide text-ayurveda-dark/70"
        >
          {item}
        </span>
      ))}
    </div>
    <p className="rounded-2xl bg-ayurveda-forest/10 p-4 text-sm italic text-ayurveda-forest">
      {remedy.affirmation}
    </p>
  </div>
);

export default RemedyCard;
