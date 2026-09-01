import { Flag, Leaf, ShieldCheck, ThumbsUp } from "lucide-react";

const points = [
  {
    icon: Flag,
    title: "Veteran Owned & Operated",
    copy:
      "JMG is run the way it was built — on discipline, punctuality, and doing the job right the first time. You're supporting a local veteran-owned business, not a franchise.",
  },
  {
    icon: ShieldCheck,
    title: "Surface-Safe Methods",
    copy:
      "Pressure and chemical strength are matched to what you're cleaning. Concrete gets what concrete needs; siding and wood get a gentler touch. No damage, no shortcuts.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly Solutions",
    copy:
      "Our cleaning solutions break down grime without harming your lawn, garden, or pets. Clean property, clear conscience.",
  },
  {
    icon: ThumbsUp,
    title: "Free Estimates, No Pressure",
    copy:
      "Every job starts with a free, honest estimate. You'll know the price before we start — no surprises on the invoice.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why" className="bg-ink py-20 text-white">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-sm font-semibold uppercase tracking-wide text-cyan">
          The JMG standard
        </p>
        <h2 className="font-display mt-2 max-w-xl text-4xl font-extrabold md:text-5xl">
          Why homeowners call JMG.
        </h2>

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {points.map(({ icon: Icon, title, copy }) => (
            <div key={title} className="flex gap-4">
              <Icon className="h-7 w-7 shrink-0 text-cyan" strokeWidth={1.75} />
              <div>
                <h3 className="font-display text-lg font-bold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/75">
                  {copy}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
