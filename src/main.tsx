import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "@fontsource/archivo/400.css";
import "@fontsource/archivo/600.css";
import "@fontsource/archivo/700.css";
import "@fontsource/archivo/800.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter-tight/400.css";
import "@fontsource/inter-tight/500.css";
import "@fontsource/inter-tight/600.css";
import "@fontsource/jetbrains-mono/400.css";

createRoot(document.getElementById("root")!).render(<App />);

// Hide the boot loader (index.html) once the page has something worth showing:
// fonts and the hero photo, or after 4 seconds at most so a slow image never blocks the site.
requestAnimationFrame(() => {
  const img = document.querySelector<HTMLImageElement>(".hero img");
  const photo =
    img && !img.complete
      ? new Promise<void>((resolve) => {
          img.addEventListener("load", () => resolve(), { once: true });
          img.addEventListener("error", () => resolve(), { once: true });
        })
      : Promise.resolve();
  Promise.race([Promise.all([document.fonts.ready, photo]), new Promise((r) => setTimeout(r, 4000))]).then(() => window.__bootDone?.());
});
