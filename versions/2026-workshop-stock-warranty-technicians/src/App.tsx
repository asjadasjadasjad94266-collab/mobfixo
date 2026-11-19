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
import StackCards from "@/components/StackCards";
import Collection from "@/components/Collection";
import Interlude from "@/components/Interlude";
import Process from "@/components/Process";
import Gallery from "@/components/Gallery";
import RepairServices from "@/components/RepairServices";
import VideoSection from "@/components/VideoSection";
import Palette from "@/components/Palette";
import Voices from "@/components/Voices";
import Doors from "@/components/Doors";
import Footer from "@/components/Footer";
import { EASE } from "@/lib/motion";
import { useRoute } from "@/Router";
import About from "@/pages/About";
import AdminLogin from "@/pages/AdminLogin";
import AdminDashboard from "@/pages/AdminDashboard";
import WarrantyPage from "@/pages/Warranty";
import { FranchiseRequestPage } from "@/components/admin/SpareParts";
import { WorkshopProvider } from "@/lib/workshop/storage";

function StickyOrderBar({ ready }: { ready: boolean }) {
  const [show, setShow] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    const doc = document.documentElement;
    const nearEnd = v + window.innerHeight > doc.scrollHeight - 700;
    const overlaps = ["repair", "collection", "film", "gallery", "palette"].some((id) => {
      const r = document.getElementById(id)?.getBoundingClientRect();
      return !!r && r.top < window.innerHeight * 0.7 && r.bottom > window.innerHeight * 0.3;
    });
    setShow(v > window.innerHeight * 0.85 && !nearEnd && !overlaps);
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
          <div className="flex items-center justify-between rounded-none border border-cream/10 bg-espresso/95 py-1.5 pl-5 pr-1.5 shadow-[0_18px_40px_-18px_rgba(34,25,20,0.9)] backdrop-blur-xl">
            <div className="leading-tight">
              <p className="text-[0.52rem] tracking-[0.24em] text-cream/45 uppercase">
                Volta One · Flagship
              </p>
              <p className="font-display text-lg text-cream">
                $899 <span className="text-[0.6rem] text-cream/40">· free shipping</span>
              </p>
            </div>
            <a
              href="#collection"
              className="rounded-none bg-ember px-5 py-3 text-[0.6rem] font-medium tracking-[0.18em] text-cream uppercase transition-colors duration-500 hover:bg-ember-deep"
            >
              Reserve →
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  return <WorkshopProvider><Application /></WorkshopProvider>;
}

function Application() {
  const [ready, setReady] = useState(false);
  const [route] = useRoute();
  const [authed, setAuthed] = useState(() => {
    try { return sessionStorage.getItem("volta-admin") === "1"; }
    catch { return false; }
  });

  const setAuth = (v: boolean) => {
    setAuthed(v);
    try {
      if (v) sessionStorage.setItem("volta-admin", "1");
      else sessionStorage.removeItem("volta-admin");
    } catch { /* Demo access still works for this visit when session storage is blocked. */ }
  };

  /**
   * Lock scroll while the preloader runs, then release it.
   * `overflow:hidden` on both html and body is what actually stops mobile
   * Safari/Chrome from letting the page scroll behind the curtain.
   *
   * Admin routes skip the preloader, so they must skip the lock too —
   * otherwise the login card and dashboard stay unscrollable.
   */
  const isAdmin = route === "/admin" || route === "/dashboard";
  const isSupport = route === "/warranty" || route === "/franchise";

  useEffect(() => {
    const lock = (on: boolean) => {
      document.body.style.overflow = on ? "hidden" : "";
      document.documentElement.style.overflow = on ? "hidden" : "";
      if (on) window.scrollTo(0, 0);
    };

    if (isAdmin || isSupport) {
      lock(false);
      return () => lock(false);
    }

    lock(!ready);
    return () => lock(false);
  }, [ready, isAdmin, isSupport]);

  /** admin routes skip the marketing preloader entirely */
  if (isAdmin) {
    return authed ? (
      <AdminDashboard onAuth={setAuth} />
    ) : (
      <AdminLogin onAuth={setAuth} />
    );
  }

  if (route === "/warranty") return <WarrantyPage />;
  if (route === "/franchise") return <FranchiseRequestPage />;

  return (
    <div className="relative min-h-screen bg-cream">
      <AnimatePresence>
        {!ready && <Preloader key="preloader" onFinish={() => setReady(true)} />}
      </AnimatePresence>

      {route === "/about" ? (
        <About />
      ) : (
        <>
          <Nav />
          <main>
            <Hero ready={ready} />
            <Marquee />
            <Manifesto />
            <RepairServices />
            <Features />
            <VideoSection />
            <StackCards />
            <Collection />
            <Interlude />
            <Process />
            <Gallery />
            <Palette />
            <Voices />
            <Doors />
          </main>
          <Footer />
          <StickyOrderBar ready={ready} />
        </>
      )}
    </div>
  );
}
