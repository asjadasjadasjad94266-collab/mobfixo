import { VelocityMarquee } from "@/components/Primitives";

const ROW_A = [
  "Grade-5 Titanium",
  "Silicon-Carbon Cell",
  "LTPO 120Hz",
  "Copper Coil",
  "Zero Bloatware",
];

const ROW_B = [
  "Volta One",
  "7 Years Of Updates",
  "IP69 Sealed",
  "Hand Assembled",
  "Small Batches Only",
];

export default function Marquee() {
  return (
    <section className="relative z-10 overflow-hidden bg-cream py-8">
      <div className="border-y border-cocoa/12 py-4">
        <VelocityMarquee baseVelocity={2.4}>
          {ROW_A.map((t) => (
            <span key={t} className="flex shrink-0 items-center">
              <span className="font-display text-[8vw] leading-none text-cocoa sm:text-4xl">
                {t}
              </span>
              <span className="mx-5 text-[6vw] leading-none text-ember sm:mx-7 sm:text-xl">
                ✦
              </span>
            </span>
          ))}
        </VelocityMarquee>
      </div>

      <div className="-rotate-[1.6deg] border-b border-cocoa/10 bg-espresso py-4">
        <VelocityMarquee baseVelocity={-1.9} className="mask-fade-x">
          {ROW_B.map((t) => (
            <span key={t} className="flex shrink-0 items-center">
              <span className="text-stroke-cream font-display text-[8vw] leading-none sm:text-4xl">
                {t}
              </span>
              <span className="mx-5 text-[6vw] leading-none text-ember-soft sm:mx-7 sm:text-xl">
                ✦
              </span>
            </span>
          ))}
        </VelocityMarquee>
      </div>
    </section>
  );
}
