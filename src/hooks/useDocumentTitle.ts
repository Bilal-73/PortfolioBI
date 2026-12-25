import { useEffect } from "react";

/** Sets the tab title while the page is shown, then restores the previous one. */
export function useDocumentTitle(title: string) {
  useEffect(() => {
    const prev = document.title;
    document.title = title;
    return () => {
      document.title = prev;
    };
  }, [title]);
}
