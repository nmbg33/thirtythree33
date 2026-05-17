import { useEffect, useRef, useState } from "react";

interface PreloaderProps {
  onComplete: () => void;
}

const SESSION_KEY = "tt_preloader_seen";
const MAX_DURATION = 1200;
const MIN_DURATION = 600;
const EXIT_DURATION = 500;

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "exiting" | "done">("loading");
  const completed = useRef(false);

  useEffect(() => {
    // Skip preloader entirely on subsequent navigations within the session
    if (typeof window !== "undefined" && sessionStorage.getItem(SESSION_KEY)) {
      setPhase("done");
      onComplete();
      return;
    }

    const startTime = performance.now();
    let rafId = 0;

    const tick = () => {
      const elapsed = performance.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / MAX_DURATION) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    const finish = () => {
      if (completed.current) return;
      completed.current = true;
      cancelAnimationFrame(rafId);
      setProgress(100);
      setPhase("exiting");
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // sessionStorage may be unavailable in private/incognito; ignore
      }
      setTimeout(() => {
        setPhase("done");
        onComplete();
      }, EXIT_DURATION);
    };

    // Finish when either: hero image is ready + min duration passed, or max timeout
    const minTimer = window.setTimeout(() => {
      const heroImg = document.querySelector<HTMLImageElement>(".hero-bg-image");
      if (!heroImg || heroImg.complete) {
        finish();
      } else {
        heroImg.addEventListener("load", finish, { once: true });
        heroImg.addEventListener("error", finish, { once: true });
      }
    }, MIN_DURATION);

    const maxTimer = window.setTimeout(finish, MAX_DURATION);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(minTimer);
      clearTimeout(maxTimer);
    };
  }, [onComplete]);

  if (phase === "done") return null;

  const letters = "thirtythree".split("");

  return (
    <div
      className={`fixed inset-0 z-[999999] flex flex-col items-center justify-center transition-all duration-500 ${
        phase === "exiting" ? "opacity-0 scale-[1.03]" : "opacity-100 scale-100"
      }`}
      style={{ backgroundColor: "#1a1a1a" }}
      aria-hidden="true"
    >
      <div className="relative mb-8 overflow-hidden">
        <div className="flex justify-center">
          {letters.map((letter, i) => (
            <span
              key={i}
              className="inline-block font-bold text-white"
              style={{
                fontSize: "clamp(2.5rem, 10vw, 5rem)",
                fontFamily: "'Space Grotesk', system-ui, sans-serif",
                letterSpacing: "-0.02em",
                animation: `letter-reveal 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards`,
                animationDelay: `${0.05 + i * 0.035}s`,
                opacity: 0,
                transform: "translateY(40px)",
              }}
            >
              {letter}
            </span>
          ))}
        </div>
      </div>

      <div className="w-[min(280px,70vw)]">
        <div
          className="h-[1px] overflow-hidden"
          style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
        >
          <div
            className="h-full"
            style={{
              width: `${progress}%`,
              background: "#FFE500",
              transition: "width 0.15s linear",
            }}
          />
        </div>
        <div
          className="flex justify-between mt-3 text-xs uppercase tracking-widest"
          style={{ fontFamily: "'Space Grotesk', monospace" }}
        >
          <span style={{ color: "rgba(255,255,255,0.3)" }}>Loading</span>
          <span style={{ color: "rgba(255,255,255,0.6)", fontWeight: 500 }}>{progress}%</span>
        </div>
      </div>

      <style>{`
        @keyframes letter-reveal {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
