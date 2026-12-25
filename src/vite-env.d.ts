/// <reference types="vite/client" />

interface Window {
  /** Hides the boot loader in index.html once the app has rendered. */
  __bootDone?: () => void;
}
