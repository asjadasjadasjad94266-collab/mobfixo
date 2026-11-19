import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { IMG } from "@/lib/data";
import { EASE } from "@/lib/motion";
import { MaskText } from "@/components/Primitives";

/**
 * Content sourced from asrfixit.com — service offering cards.
 * Effects are ADDED on top of the existing site animations, nothing removed.
 */

const REPAIR_SERVICES = [
  {
    title: "All Brand Repair",
    body: "We understand that your gadgets are more than just tools — they're a part of your life. Expert repair for all major brands of smartphones, tablets and other electronic devices.",
    img: IMG.bench,
    icon: "gear",
  },
  {
    title: "Phone Repair",
    body: "We specialize in high-quality phone repair services you can rely on. Cracked screen, battery issues, water damage or any other problem — our expert technicians are here to get it working fast.",
    img: IMG.chip,
    icon: "phone",
  },
  {
    title: "Tablet Repair",
    body: "Your tablet is a vital tool for work, school or entertainment. When it breaks it causes serious disruption — so we specialize in fast, reliable and affordable tablet repair for all major brands.",
    img: IMG.board,
    icon: "tablet",
  },
  {
    title: "Laptop Repair",
    body: "From dead boards to broken hinges and failed batteries, our lab handles laptop and computer repair with the same chip-level care we give a phone.",
    img: IMG.scope,
    icon: "laptop",
  },
  {
    title: "Data Recovery",
    body: "Photos, work and contacts stay safe. Board-level recovery pulls data back from devices that will not power on at all.",
    img: IMG.board,
    icon: "data",
  },
  {
    title: "Doorstep Service",
    body: "Book a free technician visit at your home or work, at a time slot that suits you. Same-day pickup and drop across the NCR.",
    img: IMG.lab,
    icon: "home",
  },
];

const ICONS: Record<string, React.ReactNode> = {
  gear: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" />
    </>
  ),
  phone: (
    <>
      <rect x="6" y="2" width="12" height="20" rx="3" />
      <path d="M10.5 18.5h3" />
    </>
  ),
  tablet: (
    <>
      <rect x="4" y="2" width="16" height="20" rx="3" />
      <path d="M11 18.5h2" />
    </>
  ),
  laptop: (
    <>
      <rect x="4" y="5" width="16" height="11" rx="2" />
      <path d="M2 19h20" />
    </>
  ),
  data: (
    <>
      <ellipse cx="12" cy="6" rx="8" ry="3" />
      <path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6" />
      <path d="M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
    </>
  ),
  home: (
    <>
      <path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path d="M9 21v-8h6v8" />
    </>
  ),
};

/** Tilt-on-hover: the card follows the cursor subtly, like asrfixit's cards */
function TiltCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setT({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 9,
      mx: px * 100,
      my: py * 100,
    });
  };

  const reset = () => setT({ rx: 0, ry: 0, mx: 50, my: 50 });

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className={`group relative [perspective:1200px] ${className ?? ""}`}
    >
      <motion.div
        animate={{ rotateX: t.rx, rotateY: t.ry }}
        transition={{ duration: 0.65, ease: EASE }}
        className="relative h-full [transform-style:preserve-3d]"
      >
        {/* cursor-following glow */}
        <span
          className="pointer-events-none absolute inset-0 rounded-[24px] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          style={{
            background: `radial-gradient(420px circle at ${t.mx}% ${t.my}%, rgba(192,86,0,0.16), transparent 62%)`,
          }}
        />
        {children}
      </motion.div>
    </div>
  );
}

export default function RepairServices() {
  return (
    <section id="repair" className="relative bg-cream px-6 py-24 sm:px-10 sm:py-32">
      {/* dotted backdrop, like asrfixit */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #4B342E 1.4px, transparent 1.4px)",
          backgroundSize: "22px 22px",
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        {/* heading */}
        <div className="mb-16 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow text-ember">What we do</span>
            <h2 className="mt-4 font-display text-[10vw] leading-[0.95] text-cocoa sm:text-5xl">
              <MaskText text="Efficient repair" />
              <br />
              <span className="text-ember">
                <MaskText text="solutions." delay={0.12} />
              </span>
            </h2>
          </div>
          <p className="max-w-md text-[0.85rem] leading-relaxed text-cocoa/60">
            Efficient mobile repair isn't just about fixing the problem — it's
            about doing it right the first time, minimising downtime, and making
            sure your device performs as good as new.
          </p>
        </div>

        {/* cards */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {REPAIR_SERVICES.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 46 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.9, ease: EASE, delay: (i % 3) * 0.09 }}
            >
              <TiltCard className="h-full">
                {/* card shell — slow lift + shadow on hover */}
                <div className="relative flex h-full flex-col overflow-hidden rounded-[24px] border border-cocoa/10 bg-white shadow-[0_6px_24px_-14px_rgba(51,35,32,0.28)] transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2.5 group-hover:border-ember/45 group-hover:shadow-[0_34px_64px_-26px_rgba(51,35,32,0.45)]">
                  {/* image block */}
                  <div className="relative h-[220px] overflow-hidden">
                    <img
                      src={s.img}
                      alt={s.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.14]"
                    />

                    {/* orange tint that fades in slowly, like asrfixit's red wash */}
                    <span className="absolute inset-0 bg-[#C05600] opacity-0 mix-blend-multiply transition-opacity duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-70" />

                    {/* bottom gradient */}
                    <span className="absolute inset-0 bg-gradient-to-t from-cocoa-ink/45 via-transparent to-transparent opacity-70 transition-opacity duration-700 group-hover:opacity-100" />

                    {/* floating icon box — slides up + straightens on hover */}
                    <span className="absolute left-6 top-6 flex h-14 w-14 -rotate-6 items-center justify-center rounded-[14px] bg-ember text-cream shadow-[0_10px_26px_-8px_rgba(51,35,32,0.6)] transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:rotate-0 group-hover:bg-cocoa">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-6 w-6 transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                      >
                        {ICONS[s.icon]}
                      </svg>
                    </span>
                  </div>

                  {/* body */}
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="font-display text-[1.55rem] leading-tight text-cocoa transition-colors duration-700 group-hover:text-ember">
                      {s.title}
                    </h3>

                    <p className="mt-3 flex-1 text-[0.85rem] leading-relaxed text-cocoa/60 transition-colors duration-700 group-hover:text-cocoa/80">
                      {s.body}
                    </p>

                    {/* link row — underline draws in, arrow slides */}
                    <div className="mt-6 flex items-center justify-between border-t border-cocoa/10 pt-5">
                      <span className="relative text-[0.62rem] font-medium tracking-[0.22em] text-cocoa uppercase">
                        Learn more
                        <span className="absolute -bottom-1.5 left-0 h-[1.5px] w-0 bg-ember transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full" />
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-cocoa/15 text-cocoa transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-ember group-hover:bg-ember group-hover:text-cream">
                        <span className="transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5">
                          →
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
