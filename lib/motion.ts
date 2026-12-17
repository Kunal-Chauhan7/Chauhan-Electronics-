import type { CSSProperties } from "react";

/** Stagger delay for `.hero-in`, `[data-reveal]` and `.float` elements. */
export function delay(ms: number): CSSProperties {
  return { "--d": `${ms}ms` } as CSSProperties;
}

/**
 * Runs before first paint (inlined in <head>): hides [data-reveal] elements so they can
 * animate in. If the app never hydrates, the class is removed again so nothing stays hidden.
 */
export const revealBootScript = `(function(){var d=document.documentElement;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('js-reveal');setTimeout(function(){if(!window.__revealReady)d.classList.remove('js-reveal')},4000)})();`;
