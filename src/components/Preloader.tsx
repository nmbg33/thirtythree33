import { useEffect, useState } from "react";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "exiting" | "done">("loading");

  useEffect(() => {
    const duration = 2000;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(newProgress);

      if (newProgress < 100) {
        requestAnimationFrame(animate);
      } else {
        setTimeout(() => {
          setPhase("exiting");
          setTimeout(() => {
            setPhase("done");
            onComplete();
          }, 600);
        }, 200);
      }
    };

    requestAnimationFrame(animate);
  }, [onComplete]);

  if (phase === "done") return null;

  const letters = "thirtythree".split("");

  return (
    <div
      className={`fixed inset-0 z-[999999] flex flex-col items-center justify-center transition-all duration-600 ${
        phase === "exiting" ? "opacity-0 scale-105" : "opacity-100 scale-100"
      }`}
      style={{ backgroundColor: "#1a1a1a" }}
    >
      {/* Logo with staggered letter animation */}
      <div className="relative mb-8 overflow-hidden">
        <div className="flex justify-center">
          {letters.map((letter, i) => (
            <span
              key={i}
              className="inline-block font-bold text-white"
              style={{
                fontSize: "clamp(2.5rem, 10vw, 5rem)",
                fontFamily: "'Inter', system-ui, sans-serif",
                letterSpacing: "-0.02em",
                animation: `letter-reveal 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards`,
                animationDelay: `${0.1 + i * 0.05}s`,
                opacity: 0,
                transform: "translateY(40px)",
              }}
            >
              {letter}
            </span>
          ))}
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-[min(280px,70vw)]">
        <div
          className="h-[1px] overflow-hidden"
          style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
        >
          <div
            className="h-full transition-all duration-100 ease-out"
            style={{
              width: `${progress}%`,
              background: "#FFE500",
            }}
          />
        </div>
        <div
          className="flex justify-between mt-3 text-xs uppercase tracking-widest"
          style={{ fontFamily: "'Inter', monospace" }}
        >
          <span style={{ color: "rgba(255,255,255,0.3)" }}>Loading</span>
          <span style={{ color: "rgba(255,255,255,0.6)", fontWeight: 500 }}>{progress}%</span>
        </div>
      </div>

      <style>{`
        @keyframes letter-reveal {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
