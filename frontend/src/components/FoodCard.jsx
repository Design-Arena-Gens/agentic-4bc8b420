const FoodCard = ({ food }) => (
  <article className="flex flex-col rounded-3xl border border-ayurveda-moss/20 bg-white/90 p-6 shadow-lg">
    <div className="flex items-center justify-between">
      <h3 className="font-display text-xl text-ayurveda-forest">{food.name}</h3>
      <span className="rounded-full bg-ayurveda-sand px-3 py-1 text-xs text-ayurveda-dark/70">
        {food.calories} kcal
      </span>
    </div>
    <p className="mt-3 text-sm text-ayurveda-dark/80">{food.description}</p>
    <div className="mt-4 flex flex-wrap gap-2">
      {food.diseases.map((disease) => (
        <span
          key={disease}
          className="rounded-full bg-ayurveda-forest/10 px-3 py-1 text-xs font-medium text-ayurveda-forest"
        >
          {disease}
        </span>
      ))}
    </div>
    <div className="mt-4">
      <p className="text-xs font-semibold uppercase tracking-widest text-ayurveda-dark/60">
        Benefits
      </p>
      <ul className="mt-2 list-disc pl-5 text-sm text-ayurveda-dark/80">
        {food.benefits.map((benefit) => (
          <li key={benefit}>{benefit}</li>
        ))}
      </ul>
    </div>
    <a
      href={food.recipeUrl}
      target="_blank"
      rel="noreferrer"
      className="mt-6 inline-flex items-center justify-center rounded-full bg-ayurveda-forest px-5 py-2 text-sm font-semibold text-white transition hover:bg-ayurveda-dark"
    >
      View Ayurvedic Recipe
    </a>
  </article>
);

export default FoodCard;
