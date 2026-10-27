"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

// Figures from the owner's agreed change list (14 Oct 2026). Single numbers
// count up as they scroll in; ranges are shown as they are.
const STATS: { value: number | string; suffix: string; label: string; note: string }[] = [
  { value: "15–20", suffix: "g", label: "Protein per bar", note: "Across our four flavours" },
  { value: 4, suffix: "", label: "Distinct flavours", note: "Find your favourite" },
  { value: 12, suffix: "", label: "Bars per box", note: "Individually wrapped, ready to enjoy" },
  { value: "45–55", suffix: "g", label: "Bar size by flavour", note: "45g Almond and Matcha Coconut; 55g Strawberry and Dark Chocolate" },
];

export function Stats() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          gsap.from(el, {
            textContent: 0,
            snap: { textContent: 1 },
            duration: 1.8,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          });
        });
        gsap.from("[data-stat]", {
          y: 60,
          autoAlpha: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
        });
        gsap.from("[data-stat-line]", {
          scaleX: 0,
          transformOrigin: "left",
          duration: 1.2,
          stagger: 0.12,
          ease: "power3.inOut",
          scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="why-title" className="bg-paper">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32">
        <div className="max-w-2xl">
          <p className="eyebrow text-espresso-soft">Why Brydge</p>
          <h2 id="why-title" className="display mt-4 text-5xl sm:text-7xl">
            Great taste.
            <br />
            <span className="text-strawberry">Balanced nutrition.</span>
          </h2>
        </div>
        <ul className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s) => (
            <li key={s.label} data-stat>
              <span data-stat-line className="block h-1 w-full bg-espresso" />
              <p className="display mt-6 whitespace-nowrap text-6xl normal-case sm:text-7xl">
                {typeof s.value === "number" ? <span data-count>{s.value}</span> : s.value}
                {s.suffix}
              </p>
              <p className="mt-3 font-display text-sm font-extrabold uppercase tracking-widest">{s.label}</p>
              <p className="mt-1 text-sm text-espresso-soft">{s.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
