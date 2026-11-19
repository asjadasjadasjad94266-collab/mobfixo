import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SERVICES, SKILLS } from "@/lib/data";
import { EASE } from "@/lib/motion";
import { MaskText } from "@/components/Primitives";

const ICONS: Record<string, React.ReactNode> = {
  screen: (
    <>
      <rect x="5" y="2" width="14" height="20" rx="3" />
      <path d="M9 18h6" />
    </>
  ),
  battery: (
    <>
      <rect x="2" y="7" width="17" height="10" rx="2" />
      <path d="M22 11v2M11 9v4M9 11h4" />
    </>
  ),
  drop: <path d="M12 2.7s6 6.3 6 10.3a6 6 0 0 1-12 0c0-4 6-10.3 6-10.3Z" />,
  chip: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
    </>
  ),
  code: <path d="m9 18-6-6 6-6M15 6l6 6-6 6" />,
  tablet: (
    <>
      <rect x="4" y="2" width="16" height="20" rx="3" />
      <path d="M11 18.5h2" />
    </>
  ),
};

/** desktop ke liye per-column drift; mobile pe single column hai to nahi */
const useIsDesktop = () => {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return isDesktop;
};

const DRIFT = [0, 44, -30];

function Card({
  service,
  index,
  progress,
}: {
  service: (typeof SERVICES)[number];
  index: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const col = index % 3;
  const isDesktop = useIsDesktop();
  const y = useTransform(
    progress,
    [0, 1],
    isDesktop ? [DRIFT[col], -DRIFT[col]] : [0, 0]
  );

  return (
    <motion.div style={{ y }} className="will-change-transform">
      <motion.article
        initial={{ opacity: 0, y: 54, filter: "blur(6px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: EASE, delay: col * 0.09 }}
        whileTap={{ scale: 0.985 }}
        className="group relative h-full overflow-hidden rounded-[20px] border border-white/10 bg-white/[0.03] p-7 transition-colors duration-500 active:border-ember/60 active:bg-white/[0.06] hover:border-ember/60 hover:bg-white/[0.06]"
      >
        <span className="pointer-events-none absolute -right-14 -top-14 h-32 w-32 rounded-full bg-ember/0 blur-2xl transition-colors duration-700 group-active:bg-ember/20 group-hover:bg-ember/20" />

        <div className="relative flex items-start justify-between">
          <motion.span
            initial={{ scale: 0.7, opacity: 0, rotate: -25 }}
            whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.15 + col * 0.09 }}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ember/35 text-ember"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-[18px] w-[18px]"
            >
              {ICONS[service.icon]}
            </svg>
          </motion.span>
          <span className="text-[0.58rem] tracking-[0.24em] text-white/25">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h3 className="relative mt-6 font-display text-[1.35rem] leading-tight text-cream">
          {service.name}
        </h3>
        <p className="relative mt-2.5 text-[0.83rem] leading-relaxed text-cream/55">
          {service.body}
        </p>

        <div className="relative mt-6 flex items-center justify-between border-t border-white/10 pt-4">
          <span className="font-display text-[1.05rem] text-ember-soft">
            {service.price}
          </span>
          <span className="text-[0.55rem] tracking-[0.2em] text-cream/45 uppercase">
            {service.time}
          </span>
        </div>
      </motion.article>
    </motion.div>
  );
}

function SkillBar({ label, value, i }: { label: string; value: number; i: number }) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="text-[0.65rem] tracking-[0.2em] text-cream uppercase">{label}</span>
        <span className="font-display text-[1.05rem] text-ember-soft">{value}%</span>
      </div>
      <div className="mt-2 h-[2px] overflow-hidden bg-white/10">
        <motion.div
          className="h-full origin-left bg-ember"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: value / 100 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.2 + i * 0.15 }}
        />
      </div>
    </div>
  );
}

function BookingForm() {
  const field =
    "w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-[0.85rem] text-cream placeholder:text-cream/35 transition-colors focus:border-ember focus:outline-none";

  const inputMotion = (i: number) => ({
    initial: { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.8, ease: EASE, delay: 0.1 + i * 0.08 },
  });

  return (
    <form className="mt-8 space-y-3" onSubmit={(e) => e.preventDefault()}>
      <div className="grid gap-3 sm:grid-cols-2">
        <motion.select required defaultValue="" className={field} {...inputMotion(0)}>
          <option value="" className="bg-espresso-ink">
            Select your device
          </option>
          {["Apple iPhone", "Samsung Galaxy", "OnePlus", "Xiaomi / Redmi", "Vivo / Oppo", "iPad / Tablet", "Smartwatch", "Other"].map(
            (d) => (
              <option key={d} className="bg-espresso-ink">
                {d}
              </option>
            )
          )}
        </motion.select>
        <motion.select required defaultValue="" className={field} {...inputMotion(1)}>
          <option value="" className="bg-espresso-ink">
            Select the issue
          </option>
          {["Cracked screen", "Battery draining", "Not charging", "Water damage", "Camera / mic", "Software issue", "Board dead", "Other"].map(
            (d) => (
              <option key={d} className="bg-espresso-ink">
                {d}
              </option>
            )
          )}
        </motion.select>
      </div>
      <motion.input
        required
        type="tel"
        placeholder="Your mobile number"
        className={field}
        {...inputMotion(2)}
      />
      <motion.button
        type="submit"
        className="group relative w-full overflow-hidden rounded-full bg-ember px-7 py-4 text-[0.62rem] font-semibold tracking-[0.22em] text-cream uppercase"
        {...inputMotion(3)}
      >
        <span className="relative z-10">Get a free quote</span>
        <span className="absolute inset-0 translate-y-full bg-cream transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
        <span className="absolute inset-0 flex translate-y-full items-center justify-center text-[0.62rem] font-semibold tracking-[0.22em] text-cocoa uppercase transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0">
          Get a free quote
        </span>
      </motion.button>
      <motion.p
        className="pt-1 text-center text-[0.68rem] text-cream/45"
        {...inputMotion(4)}
      >
        Free diagnosis · No fix, no fee · Callback in 15 minutes
      </motion.p>
    </form>
  );
}

export default function Services() {
  const ref = useRef<HTMLElement>(null);
  const isDesktop = useIsDesktop();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const ruleScale = useTransform(scrollYProgress, [0.1, 0.4], [0, 1]);
  /** mobile pe heading drift nahi — clean read */
  const headingY = useTransform(scrollYProgress, [0, 0.3], isDesktop ? [34, 0] : [0, 0]);

  return (
    <section
      id="services"
      ref={ref}
      className="relative bg-espresso px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <motion.div style={{ y: headingY }} className="min-w-0">
            <motion.span
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="eyebrow block text-ember-soft"
            >
              Our services
            </motion.span>
            <h2 className="mt-4 max-w-xl font-display text-[10vw] leading-[0.96] text-cream sm:text-6xl">
              <MaskText text="Efficient mobile" />
              <br />
              <span className="text-stroke-cream">
                <MaskText text="repair solutions." delay={0.1} />
              </span>
             </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
            className="max-w-sm text-[0.86rem] leading-relaxed text-cream/55"
          >
            A cracked screen, a battery that will not last the morning, water
            damage or a board nobody else could revive — all of it, every brand.
          </motion.p>
        </div>

        <motion.div
          style={{ scaleX: ruleScale }}
          className="mt-10 h-[1px] w-full origin-left bg-white/12"
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Card key={s.name} service={s} index={i} progress={scrollYProgress} />
          ))}
        </div>

        <div className="mt-20 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <motion.div
            id="book"
            initial={{ opacity: 0, y: 46 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: EASE }}
            className="rounded-[24px] border border-white/10 bg-white/[0.03] p-8 sm:p-10"
          >
            <span className="eyebrow text-ember-soft">Book a repair</span>
            <h3 className="mt-4 font-display text-[1.85rem] leading-tight text-cream sm:text-4xl">
              Tell us what broke.
            </h3>
            <p className="mt-2.5 text-[0.85rem] leading-relaxed text-cream/55">
              Two taps and a number. We quote a fixed price before you leave the
              house.
            </p>
            <BookingForm />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 46 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: EASE, delay: 0.12 }}
            className="flex flex-col justify-center"
          >
            <span className="eyebrow text-ember-soft">Our track record</span>
            <h3 className="mt-4 font-display text-[1.85rem] leading-tight text-cream sm:text-4xl">
              Numbers from the bench.
            </h3>
            <p className="mt-2.5 max-w-sm text-[0.85rem] leading-relaxed text-cream/55">
              Over 32,000 devices repaired across Dwarka, Palam and Uttam Nagar —
              with a 99% satisfaction rating.
            </p>
            <div className="mt-9 space-y-6">
              {SKILLS.map((s, i) => (
                <SkillBar key={s.label} label={s.label} value={s.value} i={i} />
              ))}
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
              {[
                ["32k+", "Repairs"],
                ["99%", "Satisfaction"],
                ["45m", "Avg. time"],
              ].map(([k, v], i) => (
                <motion.div
                  key={v}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.8, ease: EASE, delay: i * 0.1 }}
                >
                  <p className="font-display text-[1.6rem] leading-none text-cream sm:text-3xl">
                    {k}
                  </p>
                  <p className="mt-2 text-[0.5rem] tracking-[0.2em] text-cream/45 uppercase">
                    {v}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
