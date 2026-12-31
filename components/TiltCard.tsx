"use client";

import type { PointerEvent, ReactNode } from "react";

/** Leans towards the mouse. Touch and reduced-motion visitors get a still card. */
export default function TiltCard({ children }: { children: ReactNode }) {
  const lean = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
  };

  return (
    <div
      className="transition-transform duration-200 ease-out"
      onPointerMove={lean}
      onPointerLeave={(e) => {
        e.currentTarget.style.transform = "";
      }}
    >
      {children}
    </div>
  );
}
