import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EASE } from "@/lib/motion";
import { Link } from "@/Router";

/**
 * Admin login — demo credentials
 *   email:    admin@mobfixo.in
 *   password: mobfixo2026
 */

const DEMO = { email: "admin@mobfixo.in", pass: "mobfixo2026" };

type Stage = "form" | "checking" | "done";

export default function AdminLogin({
  onAuth,
}: {
  onAuth: (v: boolean) => void;
}) {
  const [stage, setStage] = useState<Stage>("form");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const [show, setShow] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");

    if (!email.includes("@") || pass.length < 4) {
      setErr("Enter a valid email and a password of at least 4 characters.");
      return;
    }

    setStage("checking");

    // simulated auth round-trip
    window.setTimeout(() => {
      if (
        email.trim().toLowerCase() === DEMO.email &&
        pass === DEMO.pass
      ) {
        setStage("done");
        window.setTimeout(() => onAuth(true), 700);
      } else {
        setStage("form");
        setErr("Those credentials do not match an admin account.");
      }
    }, 1100);
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-espresso-ink px-5 py-16">
      {/* ambient glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-1/4 h-[30rem] w-[30rem] rounded-none"
        style={{
          background:
            "radial-gradient(circle, rgba(192,86,0,0.20) 0%, rgba(192,86,0,0) 66%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-0 h-[26rem] w-[26rem] rounded-none"
        style={{
          background:
            "radial-gradient(circle, rgba(75,52,46,0.55) 0%, rgba(75,52,46,0) 68%)",
        }}
      />
      {/* dotted texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #F8FAE7 1.3px, transparent 1.3px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative w-full max-w-md">
        {/* back link */}
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.22em] text-cream/45 transition-colors duration-500 hover:text-ember-soft"
        >
          ← Back to public site
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="edge-glow relative overflow-hidden rounded-none border border-cream/12 bg-white/[0.03] p-8 backdrop-blur-sm sm:p-10"
        >
          {/* top ember rule */}
          <span className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-ember via-ember-soft to-ember" />

          <AnimatePresence mode="wait">
            {stage !== "done" ? (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                {/* logo */}
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-none bg-ember font-display text-lg text-cream">
                    V
                  </span>
                  <span>
                    <span className="block font-display text-[1.1rem] tracking-[0.24em] text-cream">
                      Mob<span style={{ color: "#e2792b" }}>Fixo</span>
                    </span>
                    <span className="block text-[0.55rem] uppercase tracking-[0.24em] text-cream/40">
                      Admin workspace
                    </span>
                  </span>
                </div>

                <h1 className="mt-8 font-display text-[2rem] leading-tight text-cream">
                  Sign in to the lab
                </h1>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-cream/55">
                  Batch status, repair tickets and drop scheduling — all in one
                  place.
                </p>

                {/* form */}
                <form onSubmit={submit} className="mt-8 space-y-4">
                  <label className="block">
                    <span className="mb-2 block text-[0.6rem] uppercase tracking-[0.2em] text-cream/45">
                      Work email
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@mobfixo.in"
                      autoComplete="username"
                      className="w-full rounded-none border border-cream/15 bg-white/[0.04] px-4 py-3.5 text-[0.88rem] text-cream placeholder:text-cream/30 transition-colors duration-300 focus:border-ember focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-[0.6rem] uppercase tracking-[0.2em] text-cream/45">
                      Password
                    </span>
                    <span className="relative block">
                      <input
                        type={show ? "text" : "password"}
                        value={pass}
                        onChange={(e) => setPass(e.target.value)}
                        placeholder="••••••••"
                        autoComplete="current-password"
                        className="w-full rounded-none border border-cream/15 bg-white/[0.04] px-4 py-3.5 pr-14 text-[0.88rem] text-cream placeholder:text-cream/30 transition-colors duration-300 focus:border-ember focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShow((s) => !s)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-none px-2 py-1 text-[0.58rem] uppercase tracking-[0.14em] text-cream/40 transition-colors hover:text-ember-soft"
                      >
                        {show ? "Hide" : "Show"}
                      </button>
                    </span>
                  </label>

                  {/* error */}
                  <AnimatePresence>
                    {err && (
                      <motion.p
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-start gap-2 rounded-none border border-ember/35 bg-ember/10 px-4 py-3 text-[0.78rem] leading-relaxed text-ember-soft"
                      >
                        <span className="mt-px">⚠</span>
                        {err}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <div className="flex items-center justify-between pt-1">
                    <label className="flex cursor-pointer items-center gap-2.5 text-[0.75rem] text-cream/55">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="h-3.5 w-3.5 accent-[#C05600]"
                      />
                      Keep me signed in
                    </label>
                    <a
                      href="mailto:care@mobfixo.in"
                      className="text-[0.75rem] text-cream/45 transition-colors hover:text-ember-soft"
                    >
                      Forgot?
                    </a>
                  </div>

                  <button
                    type="submit"
                    disabled={stage === "checking"}
                    className="shine mt-2 w-full rounded-none bg-ember py-4 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-cream transition-transform duration-500 hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70"
                  >
                    {stage === "checking" ? (
                      <span className="inline-flex items-center justify-center gap-2.5">
                        <motion.span
                          className="h-3.5 w-3.5 rounded-none border-2 border-cream/35 border-t-cream"
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: 0.7,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                        Verifying…
                      </span>
                    ) : (
                      "Sign in"
                    )}
                  </button>
                </form>

                {/* demo hint with 1-click fast login */}
                <div className="mt-7 flex items-center justify-between rounded-none border border-cream/10 bg-cream/[0.03] p-4">
                  <div>
                    <p className="text-[0.6rem] uppercase tracking-[0.2em] text-cream/35">
                      Demo credentials
                    </p>
                    <p className="mt-1 font-mono text-[0.72rem] leading-relaxed text-cream/65">
                      {DEMO.email}
                      <br />
                      {DEMO.pass}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setEmail(DEMO.email);
                      setPass(DEMO.pass);
                      setStage("checking");
                      window.setTimeout(() => {
                        setStage("done");
                        window.setTimeout(() => onAuth(true), 600);
                      }, 700);
                    }}
                    className="shine rounded-none bg-ember/20 hover:bg-ember px-3.5 py-2 text-[10px] font-semibold uppercase tracking-wider text-ember-soft hover:text-white transition-all border border-ember/30"
                  >
                    1-Click Login →
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="ok"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="flex flex-col items-center py-8 text-center"
              >
                <motion.span
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="flex h-16 w-16 items-center justify-center rounded-none bg-ember text-2xl text-cream"
                >
                  ✓
                </motion.span>
                <h1 className="mt-6 font-display text-[1.7rem] text-cream">
                  Welcome back
                </h1>
                <p className="mt-2 text-[0.85rem] text-cream/55">
                  Opening the admin console…
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* footer note */}
        <p className="mt-7 text-center text-[0.62rem] uppercase tracking-[0.2em] text-cream/25">
          Demo access only · Use sample records and documents
        </p>
      </div>
    </div>
  );
}
