import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

/**
 * Announces page changes to screen readers.
 * Reads document.title after a small delay so usePageMeta has time to run.
 */
export default function RouteAnnouncer() {
  const { pathname } = useLocation();
  const [message, setMessage] = useState("");

  useEffect(() => {
    const id = window.setTimeout(() => {
      const title = document.title || pathname;
      setMessage(`Navigated to ${title}`);
    }, 250);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="sr-only"
    >
      {message}
    </div>
  );
}
