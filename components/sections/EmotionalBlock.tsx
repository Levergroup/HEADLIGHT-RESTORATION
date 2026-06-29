import Link from "next/link";

const LINES = [
  "Imagine driving home during a Connecticut rainstorm.",
  "Instead of staring into darkness...",
  "You can actually see the road.",
  "Street signs become clearer.",
  "Pedestrians are easier to spot.",
  "Your family is safer.",
];

export function EmotionalBlock() {
  return (
    <section className="section-padding bg-navy text-white">
      <div className="container max-w-2xl text-center">
        <div className="space-y-2">
          {LINES.map((line) => (
            <p key={line} className="text-lg leading-relaxed text-white/90 sm:text-xl">
              {line}
            </p>
          ))}
        </div>
        <p className="mt-6 font-heading text-2xl font-extrabold text-gold sm:text-3xl">
          That&apos;s the difference one appointment makes.
        </p>
        <Link
          href="/book"
          className="mt-8 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-gold px-8 py-3.5 font-bold text-navy shadow-card transition-transform hover:scale-105"
        >
          Book My Appointment Today
        </Link>
      </div>
    </section>
  );
}
