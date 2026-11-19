/**
 * Project B — MobFixo · mobile repair service
 * (ASR FixIt content, red-accent service cards, 3-step process, reviews)
 */

const RED = "#CC5500";

const SERVICE_CARDS = [
  {
    title: "All Brand Repair",
    body: "We understand that your gadgets are more than just tools—they're a part of your life. That's why we provide expert repair services for all major brands of smartphones, tablets, and other electronic devices.",
    tag: "Franchise-ready",
  },
  {
    title: "Phone Repair",
    body: "We specialize in providing high-quality phone repair services that you can rely on. Whether you have a cracked screen, battery issues, water damage, or any other problem, our team of expert technicians is here to get it fixed.",
    tag: "Same day",
  },
  {
    title: "Tablet Repair",
    body: "We understand the importance of your tablet in everyday life. Whether it's for work, school, or entertainment, your tablet is a vital tool, and when it breaks, it can cause serious disruptions. That's why we specialize in fast, reliable repair.",
    tag: "All brands",
  },
];

const STEPS = [
  { n: "01", t: "Book a free visit", d: "Tell us which phone has to be repaired and pick a time slot." },
  { n: "02", t: "Technician arrives", d: "A certified technician comes to your home or office with tools and parts." },
  { n: "03", t: "Get repaired", d: "Your device is made as good as new, with a 6-month warranty on the fix." },
];

const REVIEWS = [
  { n: "Priya R.", r: "Dwarka", q: "I've had my phone repaired twice now, and both times I was blown away by their quick service and affordable prices. Fixed within an hour!" },
  { n: "Neha T.", r: "Palam", q: "Their team is professional, trustworthy, and efficient. They fixed my cracked screen in no time and even gave me a warranty on the repair." },
  { n: "Aman S.", r: "Uttam Nagar", q: "Hands down the best repair centre I've ever used. The staff is knowledgeable and friendly, and they took the time to explain everything." },
];

export default function MobFixoProject() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
      {/* ===================== NAV ===================== */}
      <nav className="sticky top-0 z-50 bg-[#1a1a1a]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-none text-white"
              style={{ background: RED }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                <rect x="6" y="2" width="12" height="20" rx="3" />
                <path d="M10.5 18.5h3" />
              </svg>
            </span>
            <span className="text-lg font-bold tracking-tight text-white">
              ASR <span style={{ color: RED }}>FixIT</span>
            </span>
          </div>

          <div className="hidden gap-8 lg:flex">
            {["Home", "About", "Store", "Franchise", "Gallery", "Contact"].map((l, i) => (
              <a
                key={l}
                href="#"
                className="group relative text-[0.83rem] font-medium text-white/85 transition-colors hover:text-white"
                style={i === 0 ? { color: RED } : undefined}
              >
                {l}
                <span
                  className="absolute -bottom-1.5 left-0 h-[2px] w-0 transition-all duration-500 group-hover:w-full"
                  style={{ background: RED }}
                />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-5">
            <a href="#" className="hidden text-[0.85rem] text-white/80 transition-colors hover:text-white sm:block">
              Register
            </a>
            <span className="hidden h-5 w-[1px] bg-white/20 sm:block" />
            <a href="#" className="hidden text-[0.85rem] text-white/80 transition-colors hover:text-white sm:block">
              Login
            </a>
            <button
              className="flex h-9 w-9 items-center justify-center rounded-none text-white transition-transform duration-500 hover:scale-110"
              style={{ background: RED }}
              aria-label="Call"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.5a1 1 0 0 1-.25 1z" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* ===================== HERO ===================== */}
      <header className="relative overflow-hidden bg-[#f7f7f7]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage: "radial-gradient(circle, #d8d8d8 1.6px, transparent 1.6px)",
            backgroundSize: "20px 20px",
          }}
        />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:items-center lg:py-28">
          <div>
            <span
              className="inline-block rounded-none px-4 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-white"
              style={{ background: RED }}
            >
              India's No.1 repair centre
            </span>
            <h1 className="mt-6 text-[2.7rem] font-bold leading-[1.05] tracking-tight text-[#1a1a1a] sm:text-[3.6rem] lg:text-[4rem]">
              Your one-stop destination for{" "}
              <span style={{ color: RED }}>repair, refurbished &amp; resale</span>
            </h1>
            <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-[#555]">
              From screen replacements and battery swaps to complex motherboard
              repairs and data recovery — trained technicians, genuine spare
              parts and advanced diagnostic tools. We offer doorstep pickup and
              drop, and warranty-backed repairs.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <button
                className="shine rounded-none px-8 py-4 text-[0.82rem] font-bold uppercase tracking-wide text-white transition-transform duration-500 hover:-translate-y-1"
                style={{ background: RED }}
              >
                Book a repair
              </button>
              <button
                className="lift rounded-none border-2 border-[#1a1a1a] px-8 py-4 text-[0.82rem] font-bold uppercase tracking-wide text-[#1a1a1a] transition-colors duration-500 hover:bg-[#1a1a1a] hover:text-white"
              >
                Find a store
              </button>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-10 gap-y-4">
              {[
                ["50+", "Cities"],
                ["1000+", "Devices fixed"],
                ["6 mo", "Warranty"],
              ].map(([k, v]) => (
                <div key={v}>
                  <p className="text-2xl font-bold text-[#1a1a1a]">{k}</p>
                  <p className="text-[0.72rem] uppercase tracking-wider text-[#888]">{v}</p>
                </div>
              ))}
            </div>
          </div>

          {/* phone mock */}
          <div className="relative mx-auto w-full max-w-sm">
            <div
              className="absolute -inset-6 rounded-none opacity-20 blur-3xl"
              style={{ background: RED }}
            />
            <div className="relative mx-auto aspect-[9/19] w-64 rounded-none border-[10px] border-[#1a1a1a] bg-[#1a1a1a] shadow-2xl sm:w-72">
              <span className="absolute left-1/2 top-3 h-1.5 w-16 -translate-x-1/2 rounded-none bg-white/25" />
              <div className="h-full w-full overflow-hidden rounded-none bg-gradient-to-br from-[#f0a060] via-[#CC5500] to-[#4a1f14] p-6">
                <p className="mt-10 font-bold text-white/95" style={{ fontFamily: "Georgia, serif" }}>
                  Fixed ✓
                </p>
                <p className="mt-2 text-[0.72rem] text-white/70">
                  Screen · Battery · Board
                </p>
                <div className="mt-8 space-y-2">
                  {[90, 70, 45].map((w) => (
                    <div key={w} className="h-1.5 rounded-none bg-white/25" style={{ width: `${w}%` }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ===================== SERVICE CARDS ===================== */}
      <section className="relative bg-[#f7f7f7] px-5 py-20 sm:px-8 sm:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.55]"
          style={{
            backgroundImage: "radial-gradient(circle, #e4e4e4 1.6px, transparent 1.6px)",
            backgroundSize: "22px 22px",
          }}
        />
        <div className="relative mx-auto max-w-7xl">
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-[#888]">
            Our services
          </p>
          <h2 className="mt-3 max-w-2xl text-[2rem] font-bold leading-tight tracking-tight text-[#1a1a1a] sm:text-[2.6rem]">
            Efficient mobile repair solutions
          </h2>
          <p className="mt-5 max-w-3xl text-[0.95rem] leading-relaxed text-[#666]">
            In today's fast-paced digital world, our smartphones are more than
            just devices — they're essential lifelines. Whether it's a cracked
            screen, battery drain, software glitch, or water damage, these issues
            can disrupt your entire day.
          </p>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_CARDS.map((s, i) => (
              <article
                key={s.title}
                className="group lift edge-glow relative overflow-hidden rounded-none border border-[#e2e2e2] bg-white transition-all duration-700 hover:border-[#CC5500]"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {/* image block with red wash on hover */}
                <div className="relative h-[210px] overflow-hidden bg-[#2a2a2a]">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#3a3a3a] to-[#1a1a1a]" />
                  <div
                    className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-80"
                    style={{
                      background: `linear-gradient(135deg, ${RED}, #8f2f00)`,
                      mixBlendMode: "multiply",
                    }}
                  />

                  {/* icon box — slides up on hover */}
                  <span
                    className="absolute left-6 top-6 flex h-16 w-16 -rotate-6 items-center justify-center rounded-none text-white shadow-lg transition-all duration-700 group-hover:-translate-y-1.5 group-hover:rotate-0"
                    style={{ background: RED }}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-7 w-7 transition-transform duration-700 group-hover:scale-110">
                      {i === 0 && (
                        <>
                          <circle cx="12" cy="12" r="3" />
                          <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" />
                        </>
                      )}
                      {i === 1 && (
                        <>
                          <rect x="6" y="2" width="12" height="20" rx="3" />
                          <path d="M10.5 18.5h3" />
                        </>
                      )}
                      {i === 2 && (
                        <>
                          <rect x="4" y="2" width="16" height="20" rx="3" />
                          <path d="M11 18.5h2" />
                        </>
                      )}
                    </svg>
                  </span>

                  <span className="absolute bottom-4 right-5 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-white/0 transition-all duration-700 group-hover:text-white/80">
                    {s.tag}
                  </span>
                </div>

                {/* body */}
                <div className="p-7">
                  <h3 className="text-[1.35rem] font-bold tracking-tight text-[#1a1a1a] transition-colors duration-500 group-hover:text-[#CC5500]">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-[0.88rem] leading-relaxed text-[#666] transition-colors duration-500 group-hover:text-[#444]">
                    {s.body}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-[#eee] pt-5">
                    <span className="relative text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[#1a1a1a]">
                      Read more
                      <span
                        className="absolute -bottom-1.5 left-0 h-[2px] w-0 transition-all duration-700 group-hover:w-full"
                        style={{ background: RED }}
                      />
                    </span>
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-none border border-[#ddd] text-[#1a1a1a] transition-all duration-700 group-hover:border-transparent group-hover:text-white"
                      style={{ transitionProperty: "all" }}
                    >
                      <span className="transition-transform duration-700 group-hover:translate-x-0.5">→</span>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== HOW IT WORKS ===================== */}
      <section className="bg-white px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-[#888]">
            How it works
          </p>
          <h2 className="mt-3 text-[2rem] font-bold tracking-tight text-[#1a1a1a] sm:text-[2.6rem]">
            Three simple steps
          </h2>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <div
                key={s.n}
                className="group lift relative rounded-none border border-[#e8e8e8] p-8 transition-colors duration-700 hover:border-[#CC5500] hover:bg-[#fffaf6]"
              >
                <span
                  className="text-5xl font-bold text-[#eee] transition-colors duration-700 group-hover:text-[#CC5500]/30"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  {s.n}
                </span>
                <h3 className="mt-4 text-xl font-bold text-[#1a1a1a]">{s.t}</h3>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-[#666]">{s.d}</p>
                <span
                  className="mt-6 block h-[2px] w-0 transition-all duration-700 group-hover:w-16"
                  style={{ background: RED }}
                />
                {i < 2 && (
                  <span className="absolute -right-4 top-1/2 hidden text-2xl text-[#ddd] md:block">
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== REVIEWS ===================== */}
      <section className="bg-[#1a1a1a] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <p
            className="text-[0.7rem] font-bold uppercase tracking-[0.2em]"
            style={{ color: RED }}
          >
            Our happy clients
          </p>
          <h2 className="mt-3 text-[2rem] font-bold tracking-tight text-white sm:text-[2.6rem]">
            What customers say
          </h2>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {REVIEWS.map((r) => (
              <div
                key={r.n}
                className="group lift rounded-none border border-white/10 bg-white/[0.04] p-7 transition-colors duration-700 hover:border-[#CC5500] hover:bg-white/[0.07]"
              >
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} style={{ color: RED }} className="text-sm">
                      ★
                    </span>
                  ))}
                </div>
                <p className="mt-5 text-[0.92rem] italic leading-relaxed text-white/85">
                  "{r.q}"
                </p>
                <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-none text-[0.75rem] font-bold text-white"
                    style={{ background: RED }}
                  >
                    {r.n.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-[0.85rem] font-semibold text-white">
                      {r.n}
                    </span>
                    <span className="block text-[0.72rem] text-white/45">{r.r}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== CTA ===================== */}
      <section className="px-5 py-20 sm:px-8">
        <div
          className="mx-auto max-w-6xl rounded-none px-8 py-14 text-center sm:px-14"
          style={{ background: `linear-gradient(135deg, ${RED}, #8f2f00)` }}
        >
          <h2 className="text-[1.9rem] font-bold tracking-tight text-white sm:text-[2.6rem]">
            Ready to get your device fixed?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/85">
            Free diagnosis, genuine parts and a 6-month warranty on every repair.
            No fix, no fee.
          </p>
          <button className="shine mt-9 rounded-none bg-white px-10 py-4 text-[0.82rem] font-bold uppercase tracking-wide text-[#1a1a1a] transition-transform duration-500 hover:-translate-y-1">
            Book a free pickup
          </button>
        </div>
      </section>

      <footer className="border-t border-[#eee] bg-[#f7f7f7] px-5 py-10 text-center sm:px-8">
        <p className="text-[0.78rem] text-[#888]">
          © {new Date().getFullYear()} ASR FixIT · Project B · Repair · Refurbished · Resale
        </p>
      </footer>
    </div>
  );
}
