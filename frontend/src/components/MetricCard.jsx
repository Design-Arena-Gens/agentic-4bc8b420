const MetricCard = ({ title, value, unit, icon, tone = "forest" }) => {
  const colorClasses = {
    forest: "from-ayurveda-forest/90 to-ayurveda-forest/70",
    clay: "from-ayurveda-clay/90 to-ayurveda-clay/70",
    sun: "from-ayurveda-sun/90 to-ayurveda-sun/70 text-ayurveda-dark",
    moss: "from-ayurveda-moss/90 to-ayurveda-moss/70",
  };

  return (
    <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg">
      <div className={`absolute inset-0 bg-gradient-to-br ${colorClasses[tone]}`} />
      <div className="relative flex h-full flex-col justify-between gap-4 p-6 text-white">
        <div className="flex items-center justify-between">
          <span className="text-sm uppercase tracking-[0.2em] text-white/70">
            {title}
          </span>
          {icon}
        </div>
        <div>
          <p className="text-3xl font-semibold">{value}</p>
          {unit && <p className="text-sm uppercase tracking-wider">{unit}</p>}
        </div>
      </div>
    </div>
  );
};

export default MetricCard;
