"use client";

import { useEffect, useRef } from "react";

/**
 * Fundo vivo Córtex Studio: aurora volumétrica GPU-acelerada com deriva
 * orgânica, granulação editorial sutil e foco luminoso reativo ao ponteiro.
 * Respeita `prefers-reduced-motion: reduce` automaticamente.
 */
export function AmbientBackdrop() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = spotlightRef.current;
    if (!el) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let raf = 0;
    let tx = 50;
    let ty = 22;
    let cx = 50;
    let cy = 22;

    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el.style.setProperty("--mx", `${cx.toFixed(2)}%`);
      el.style.setProperty("--my", `${cy.toFixed(2)}%`);
      if (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) {
        raf = window.requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 100;
      ty = (e.clientY / window.innerHeight) * 100;
      if (!raf) raf = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="ambient-stage" aria-hidden="true">
      <div className="ambient-orb ambient-orb-gold" />
      <div className="ambient-orb ambient-orb-teal" />
      <div className="ambient-orb ambient-orb-rose" />
      <div ref={spotlightRef} className="ambient-pointer" />
      <div className="ambient-grain" />
    </div>
  );
}
