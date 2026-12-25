import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { prefersReducedMotion } from "@/lib/motion";

/** Opens a route, an in-page section ("/#id") or an external URL. */
export function useGo() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return useCallback(
    (href: string, external = false) => {
      if (external || /^https?:/.test(href)) {
        window.open(href, "_blank", "noopener,noreferrer");
        return;
      }
      const m = href.match(/^\/#(.+)$/);
      if (m && pathname === "/") {
        document.getElementById(m[1])?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
        history.replaceState(null, "", `#${m[1]}`);
        return;
      }
      navigate(href);
    },
    [navigate, pathname],
  );
}
