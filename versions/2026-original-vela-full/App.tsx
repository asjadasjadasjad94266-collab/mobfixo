import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { useEffect, useState } from "react";
import Preloader from "@/components/Preloader";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Manifesto from "@/components/Manifesto";
import Features from "@/components/Features";
import Collection from "@/components/Collection";
import Interlude from "@/components/Interlude";
import Process from "@/components/Process";
import Palette from "@/components/Palette";
import Voices from "@/components/Voices";
import Footer from "@/components/Footer";
import { EASE } from "@/lib/motion";

function StickyOrderBar({ ready }: { ready: boolean }) {
  const [show, setShow] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    const doc = document.documentElement;
    const nearEnd = v + window.innerHeight > doc.scrollHeight - 700;
    const gallery = document.getElementById("collection");
    const rect = gallery?.getBoundingClientRect();
    const inGallery =
      !!rect && rect.top < window.innerHeight * 0.7 && rect.bottom > window.innerHeight * 0.3;
    setShow(v > window.innerHeight * 0.85 && !nearEnd && !inGallery);
  });

  return (
    <AnimatePresence>
      {ready && show && (
        <motion.div
          initial={{ y: 110, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 110, opacity: 0 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="fixed bottom-4 left-0 right-0 z-40 mx-auto w-[calc(100%-2rem)] max-w-md"
        >
          <div className="flex items-center justify-between rounded-full border border-cream/10 bg-cocoa/95 py-1.5 pl-5 pr-1.5 shadow-[0_18px_40px_-18px_rgba(36,24,22,0.9)] backdrop-blur-xl">
            <div className="leading-tight">
              <p className="text-[0.55rem] tracking-[0.24em] text-cream/45 uppercase">
                Signature Twelve
              </p>
              <p className="font-display text-lg text-cream">
                $48 <span className="text-[0.6rem] text-cream/40">· 24 pieces</span>
              </p>
            </div>
            <a
              href="#collection"
              className="rounded-full bg-ember px-5 py-3 text-[0.62rem] tracking-[0.2em] text-cream uppercase transition-colors duration-500 hover:bg-ember-deep"
            >
              Order →
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    document.body.style.overflow = ready ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [ready]);

  return (
    <div className="relative min-h-screen bg-cream">
      <AnimatePresence>
        {!ready && <Preloader key="preloader" onFinish={() => setReady(true)} />}
      </AnimatePresence>

      <Nav />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <Manifesto />
        <Features />
        <Collection />
        <Interlude />
        <Process />
        <Palette />
        <Voices />
      </main>
      <Footer />
      <StickyOrderBar ready={ready} />
    </div>
  );
}
