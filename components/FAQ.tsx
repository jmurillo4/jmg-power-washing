"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

const faqs = [
  {
    q: "What surfaces can JMG clean?",
    a: "Driveways, sidewalks, patios, decks, fences, siding, roofs, and gutters. Our equipment adjusts to safely handle concrete, wood, composite, vinyl, brick, and stucco.",
  },
  {
    q: "Do you offer a satisfaction guarantee?",
    a: "Yes. If you're not happy with the result, tell us and we'll come back to make it right at no extra charge.",
  },
  {
    q: "How long does a typical job take?",
    a: "Most residential jobs take between 1 and 4 hours depending on the size and number of surfaces. We'll give you a time estimate along with your price quote.",
  },
  {
    q: "Do I need to be home during the service?",
    a: "Not necessarily. As long as we have access to the areas being cleaned and an outdoor water spigot, we can complete the work while you're away.",
  },
  {
    q: "Are your cleaning solutions safe for plants and pets?",
    a: "Yes, we use eco-friendly detergents that are safe for lawns, landscaping, pets, and kids once dry.",
  },
  {
    q: "How do I get a free estimate?",
    a: "Fill out the request form below or give us a call. Tell us what you'd like cleaned and roughly how big it is, and we'll get back to you with a straightforward price.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-20">
      <div className="mx-auto max-w-3xl px-5">
        <p className="text-sm font-semibold uppercase tracking-wide text-water">
          Good to know
        </p>
        <h2 className="font-display mt-2 text-4xl font-extrabold text-ink md:text-5xl">
          Questions before you book.
        </h2>

        <div className="mt-10 divide-y divide-mist border-y border-mist">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.q}>
                <button
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-lg font-bold text-ink">
                    {item.q}
                  </span>
                  <Plus
                    className={`h-5 w-5 shrink-0 text-water transition-transform duration-200 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pb-5 text-sm leading-relaxed text-concrete">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
