import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { onOpenResume, resumeLink } from "@/lib/resume";
import { DownloadIcon } from "./SocialIcons";

type Status = "idle" | "loading" | "ready" | "error";

/**
 * The résumé in a popup: every page of the PDF drawn to fit the popup's width, scrolling
 * to the end, with Download / New tab / Close in the top bar. pdf.js is loaded only the
 * first time the popup opens, and the pages come straight from the PDF, so a new résumé
 * uploaded in the admin shows up without any extra step.
 */
export function ResumeDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const pagesBox = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [pageCount, setPageCount] = useState(0);
  const started = useRef(false);

  useEffect(
    () =>
      onOpenResume(() => {
        const d = dialog.current;
        if (d && !d.open) d.showModal();
        if (!started.current) {
          started.current = true;
          void render();
        }
      }),
    [],
  );

  async function render() {
    const box = pagesBox.current;
    if (!box) return;
    setStatus("loading");
    try {
      const [pdfjs, worker] = await Promise.all([
        import("pdfjs-dist/legacy/build/pdf.mjs"),
        import("pdfjs-dist/legacy/build/pdf.worker.min.mjs?url"),
      ]);
      pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
      const pdf = await pdfjs.getDocument({ url: encodeURI(profile.resume) }).promise;
      setPageCount(pdf.numPages);
      // Draw sharp enough for the widest the popup gets, on high-density screens too.
      const cssWidth = Math.max(box.clientWidth, 360);
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      box.replaceChildren();
      for (let n = 1; n <= pdf.numPages; n++) {
        const page = await pdf.getPage(n);
        const base = page.getViewport({ scale: 1 });
        const viewport = page.getViewport({ scale: (cssWidth * ratio) / base.width });
        const canvas = document.createElement("canvas");
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.className = "resume-page";
        canvas.setAttribute("role", "img");
        canvas.setAttribute("aria-label", `Résumé page ${n} of ${pdf.numPages}`);
        box.appendChild(canvas);
        await page.render({ canvas, viewport }).promise;
      }
      setStatus("ready");
    } catch {
      started.current = false;
      setStatus("error");
    }
  }

  const close = () => dialog.current?.close();

  return (
    <dialog
      ref={dialog}
      className="resume-dialog"
      aria-label="Résumé"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="resume-top">
        <div className="resume-title">
          <h2>
            Résumé <em>· {profile.name}</em>
          </h2>
          <p className="mono">PDF{pageCount ? ` · ${pageCount} page${pageCount > 1 ? "s" : ""}` : ""} · scroll to read</p>
        </div>
        <div className="resume-actions">
          <a className="resume-btn resume-download mono" {...resumeLink}>
            <DownloadIcon />
            Download PDF
          </a>
          <a className="resume-btn resume-tab mono" href={resumeLink.href} target="_blank" rel="noopener noreferrer">
            New tab ↗
          </a>
          <button type="button" className="resume-x" aria-label="Close résumé" onClick={close}>
            <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M3 3l8 8M11 3l-8 8" />
            </svg>
          </button>
        </div>
      </div>
      <div className="resume-body">
        {status === "loading" && <p className="resume-note mono">Loading résumé…</p>}
        {status === "error" && (
          <p className="resume-note">
            Couldn't show the preview here.{" "}
            <a className="link" href={resumeLink.href} target="_blank" rel="noopener noreferrer">
              Open the PDF ↗
            </a>
          </p>
        )}
        <div className="resume-pages" ref={pagesBox} />
        {status === "ready" && <p className="resume-note mono">End of résumé</p>}
      </div>
    </dialog>
  );
}
