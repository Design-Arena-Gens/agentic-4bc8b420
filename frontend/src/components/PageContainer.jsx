const PageContainer = ({ title, description, children, hero }) => (
  <div className="bg-gradient-to-b from-ayurveda-sand via-ayurveda-sand/90 to-[#f9f2e1] min-h-screen">
    <div className="mx-auto max-w-6xl px-4 py-12">
      {title && (
        <div className="mb-10 flex flex-col gap-3 text-center md:text-left">
          <p className="leaf-divider mx-auto text-xs tracking-[0.5em] text-ayurveda-dark/60 md:mx-0">
            {hero || "AYURVEDA • HOLISTIC BALANCE"}
          </p>
          <h2 className="font-display text-3xl text-ayurveda-forest md:text-4xl">
            {title}
          </h2>
          {description && (
            <p className="max-w-2xl text-sm text-ayurveda-dark/70">
              {description}
            </p>
          )}
        </div>
      )}
      {children}
    </div>
  </div>
);

export default PageContainer;
