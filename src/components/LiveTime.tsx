import { useEffect, useState } from "react";

function formatBelgradeTime(date: Date) {
  // Belgrade is Europe/Belgrade — let Intl handle DST automatically
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Belgrade",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);
}

/**
 * Live ticking clock displayed next to "Belgrade, Serbia" in the footer.
 * Tick rate: 1s (cheap — single setState, no layout).
 */
export default function LiveTime() {
  const [time, setTime] = useState(() => formatBelgradeTime(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(formatBelgradeTime(new Date()));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span
      className="font-mono text-[11px] tracking-[0.15em] text-[#050505]/60"
      aria-label="Current time in Belgrade"
    >
      <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#050505]/60 mr-2 align-middle animate-pulse" />
      BG · {time}
    </span>
  );
}
