import { useEffect, useState, useRef } from "react";
import { gsap } from "gsap";
import { useSmoothScroll } from "../providers/SmoothScrollProvider";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "exiting" | "done">("loading");
  const [animateLetters, setAnimateLetters] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressTextRef = useRef<HTMLSpanElement>(null);
  const { lockScroll, unlockScroll } = useSmoothScroll();

  useEffect(() => {
    // Lock scroll during preloader
    lockScroll();

    // Check if mobile
    const isMobile = window.innerWidth < 768;

    // Check reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    setTimeout(() => setAnimateLetters(true), 50);

    // GSAP progress animation for smoother counting
    const totalDuration = isMobile ? 1.2 : 1.6;

    if (!prefersReducedMotion && progressBarRef.current && progressTextRef.current) {
      const progressObj = { value: 0 };

      gsap.to(progressObj, {
        value: 100,
        duration: totalDuration,
        ease: "power2.inOut",
        onUpdate: () => {
          const val = Math.round(progressObj.value);
          setProgress(val);
          if (progressBarRef.current) {
            progressBarRef.current.style.width = `${val}%`;
          }
          if (progressTextRef.current) {
            progressTextRef.current.textContent = `${val}%`;
          }
        },
        onComplete: () => {
          setPhase("exiting");

          // Exit animation
          if (containerRef.current) {
            gsap.to(containerRef.current, {
              opacity: 0,
              duration: 0.4,
              ease: "power2.out",
              onComplete: () => {
                setPhase("done");
                unlockScroll();
                onComplete();
              },
            });
          } else {
            setTimeout(() => {
              setPhase("done");
              unlockScroll();
              onComplete();
            }, 400);
          }
        },
      });
    } else {
      // Fallback for reduced motion
      const steps = 100;
      const intervalTime = (totalDuration * 1000) / steps;
      let currentProgress = 0;

      const interval = setInterval(() => {
        currentProgress += 1;
        setProgress(currentProgress);

        if (currentProgress >= 100) {
          clearInterval(interval);
          setPhase("exiting");
          setTimeout(() => {
            setPhase("done");
            unlockScroll();
            onComplete();
          }, 400);
        }
      }, intervalTime);

      return () => clearInterval(interval);
    }
  }, [onComplete, lockScroll, unlockScroll]);

  if (phase === "done") return null;

  const letters = "thirtythree".split("");

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 999999,
        backgroundColor: "#030303",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        paddingTop: "15vh",
        opacity: 1,
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "80vw",
          height: "50vh",
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(251,146,60,0.1) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      {/* Logo - AT TOP */}
      <div style={{ overflow: "hidden", marginBottom: "3rem" }}>
        <div style={{ display: "flex", justifyContent: "center" }}>
          {letters.map((letter, i) => (
            <span
              key={i}
              style={{
                display: "inline-block",
                fontSize: "clamp(2.5rem, 10vw, 5rem)",
                fontWeight: 700,
                color: "#fff",
                fontFamily: "'Syne', system-ui, sans-serif",
                letterSpacing: "-0.02em",
                transform: animateLetters ? "translateY(0)" : "translateY(-100%)",
                opacity: animateLetters ? 1 : 0,
                transition: `transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${
                  i * 0.04
                }s, opacity 0.5s ease ${i * 0.04}s`,
              }}
            >
              {letter}
            </span>
          ))}
        </div>
      </div>

      {/* Progress bar - SMOOTH with GSAP */}
      <div style={{ width: "min(200px, 60vw)" }}>
        <div
          style={{
            height: "2px",
            backgroundColor: "rgba(255,255,255,0.08)",
            borderRadius: "2px",
            overflow: "hidden",
          }}
        >
          <div
            ref={progressBarRef}
            style={{
              height: "100%",
              width: `${progress}%`,
              background: "linear-gradient(90deg, #f59e0b, #ea580c)",
              borderRadius: "2px",
            }}
          />
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "0.75rem",
            fontSize: "0.7rem",
            fontFamily: "monospace",
            color: "rgba(255,255,255,0.3)",
          }}
        >
          <span>LOADING</span>
          <span ref={progressTextRef} style={{ color: "#f59e0b" }}>
            {progress}%
          </span>
        </div>
      </div>

      {/* Corner decorations */}
      <div
        style={{
          position: "absolute",
          top: "20px",
          left: "20px",
          width: "30px",
          height: "30px",
          borderLeft: "2px solid rgba(245,158,11,0.2)",
          borderTop: "2px solid rgba(245,158,11,0.2)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "20px",
          right: "20px",
          width: "30px",
          height: "30px",
          borderRight: "2px solid rgba(245,158,11,0.2)",
          borderTop: "2px solid rgba(245,158,11,0.2)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "20px",
          left: "20px",
          width: "30px",
          height: "30px",
          borderLeft: "2px solid rgba(245,158,11,0.2)",
          borderBottom: "2px solid rgba(245,158,11,0.2)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "20px",
          right: "20px",
          width: "30px",
          height: "30px",
          borderRight: "2px solid rgba(245,158,11,0.2)",
          borderBottom: "2px solid rgba(245,158,11,0.2)",
        }}
      />
    </div>
  );
}
