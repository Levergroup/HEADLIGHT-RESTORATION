const STEPS = [
  {
    number: 1,
    title: "Book Online or Call",
    body: "Choose your time. We confirm same day.",
  },
  {
    number: 2,
    title: "We Come To You",
    body: "Our mobile unit arrives at your home, office, or wherever is convenient.",
  },
  {
    number: 3,
    title: "Drive Safer Tonight",
    body: "Your headlights are professionally restored, protected, and guaranteed.",
  },
];

export function HowItWorks() {
  return (
    <section className="section-padding bg-white">
      <div className="container">
        <h2 className="mx-auto max-w-2xl text-balance text-center font-heading text-3xl font-extrabold text-navy sm:text-4xl">
          3 Simple Steps to Crystal Clear Headlights
        </h2>

        <div className="relative mt-16 grid gap-12 md:grid-cols-3 md:gap-6">
          <div
            className="absolute left-0 right-0 top-9 hidden border-t-2 border-dashed border-navy/15 md:block"
            aria-hidden="true"
          />
          {STEPS.map((step) => (
            <div key={step.number} className="relative text-center">
              <span className="relative z-10 mx-auto flex h-[72px] w-[72px] items-center justify-center rounded-full bg-navy font-heading text-2xl font-extrabold text-gold shadow-card">
                {step.number}
              </span>
              <h3 className="mt-5 font-heading text-lg font-bold text-navy">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
