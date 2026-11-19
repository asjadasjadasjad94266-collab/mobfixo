import { VelocityMarquee } from "@/components/Primitives";
import { BRANDS } from "@/lib/data";

const ROW_A = [
  "90-Day Warranty",
  "Genuine Parts",
  "Same-Day Repair",
  "Free Diagnosis",
  "No Fix, No Fee",
];

export default function Marquee() {
  return (
    <section className="relative z-10 overflow-hidden bg-cream py-8">
      <div className="border-y border-cocoa/12 py-4">
        <VelocityMarquee baseVelocity={2.4}>
          {ROW_A.map((t) => (
            <span key={t} className="flex shrink-0 items-center">
              <span className="font-display text-[7.5vw] leading-none text-cocoa sm:text-4xl">
                {t}
              </span>
              <span className="mx-5 text-[5.5vw] leading-none text-ember sm:mx-7 sm:text-xl">
                ✦
              </span>
            </span>
          ))}
        </VelocityMarquee>
      </div>

      <div className="-rotate-[1.6deg] border-b border-cocoa/10 bg-espresso py-4">
        <VelocityMarquee baseVelocity={-1.9} className="mask-fade-x">
          {BRANDS.map((t) => (
            <span key={t} className="flex shrink-0 items-center">
              <span className="text-stroke-cream font-display text-[7.5vw] leading-none sm:text-4xl">
                {t}
              </span>
              <span className="mx-5 text-[5.5vw] leading-none text-ember-soft sm:mx-7 sm:text-xl">
                ✦
              </span>
            </span>
          ))}
        </VelocityMarquee>
      </div>
    </section>
  );
}
