"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { projects, site } from "@/lib/data";
import { angleTo, frontIndex, ringRadius } from "@/lib/ring";

const COUNT = projects.length;
const STEP = 360 / COUNT;
const SPIN = 0.008; // degrees per ms while idle

/** Hero: a drag-to-spin ring of projects. The stage takes the colour of the one in front. */
export default function Stage() {
  const ring = useRef<HTMLDivElement>(null);
  const angle = useRef(0);
  const target = useRef<number | null>(null);
  const drag = useRef<{ x: number; from: number; moved: boolean } | null>(null);
  const justDragged = useRef(false);
  const [cardWidth, setCardWidth] = useState(420);
  const [front, setFront] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const project = projects[front];
  const radius = ringRadius(COUNT, cardWidth, cardWidth * 0.12);

  useEffect(() => {
    const fit = () =>
      setCardWidth(Math.round(Math.min(innerWidth * 0.66, innerHeight * 0.5, 460)));
    fit();
    setSpinning(!matchMedia("(prefers-reduced-motion: reduce)").matches);
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, []);

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const dt = Math.min(now - last, 50);
      last = now;
      if (target.current !== null) {
        const left = target.current - angle.current;
        angle.current += still.matches ? left : left * (1 - Math.exp(-dt / 140));
        if (Math.abs(left) < 0.02) target.current = null;
      } else if (spinning && !drag.current) {
        angle.current -= dt * SPIN;
      }
      if (ring.current) {
        ring.current.style.transform = `translateZ(${-radius}px) rotateX(-9deg) rotateY(${angle.current}deg)`;
      }
      setFront(frontIndex(angle.current, COUNT));
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [radius, spinning]);

  const goTo = (index: number) => {
    setSpinning(false);
    target.current = angleTo((index + COUNT) % COUNT, angle.current, COUNT);
  };

  const release = () => {
    if (!drag.current) return;
    justDragged.current = drag.current.moved;
    if (drag.current.moved) goTo(frontIndex(angle.current, COUNT));
    drag.current = null;
  };

  return (
    <section
      id="top"
      className="stage relative flex min-h-svh flex-col overflow-hidden"
      style={{ backgroundColor: project.bg, color: project.ink }}
    >
      <nav className="relative z-10 flex items-center justify-between gap-4 px-5 py-5 sm:px-10">
        <p className="font-semibold">{site.role}</p>
        <div className="flex gap-5 sm:gap-8">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <h1 className="display pointer-events-none px-5 text-center text-[clamp(2.6rem,11.5vw,12rem)] leading-[0.82] sm:px-10">
        <span className="mb-[0.12em] block text-[0.42em] leading-none">Amesinlola</span>
        Goodluck
      </h1>

      <div
        className="ring-view relative -mt-[2vw] flex-1 cursor-grab touch-pan-y select-none active:cursor-grabbing"
        style={{ minHeight: cardWidth * 0.98 }}
        role="group"
        aria-roledescription="carousel"
        aria-label="Projects"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") goTo(front + 1);
          if (e.key === "ArrowLeft") goTo(front - 1);
        }}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          target.current = null;
          justDragged.current = false;
          drag.current = { x: e.clientX, from: angle.current, moved: false };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          const dx = e.clientX - d.x;
          if (!d.moved && Math.abs(dx) > 6) {
            d.moved = true;
            // Capture only once it is a real drag, so plain clicks still reach the cards.
            e.currentTarget.setPointerCapture(e.pointerId);
          }
          if (d.moved) angle.current = d.from + (dx / cardWidth) * STEP;
        }}
        onPointerUp={release}
        onPointerCancel={release}
        onPointerLeave={release}
      >
        <div ref={ring} className="ring absolute left-1/2 top-[42%]">
          {projects.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              aria-label={`Show ${p.title}`}
              aria-current={i === front}
              onClick={() => {
                if (!justDragged.current) goTo(i);
              }}
              className="absolute overflow-hidden rounded-xl"
              style={{
                width: cardWidth,
                height: cardWidth * 0.75,
                left: -cardWidth / 2,
                top: -cardWidth * 0.375,
                transform: `rotateY(${i * STEP}deg) translateZ(${radius}px)`,
              }}
            >
              <Image
                src={`/projects/${p.slug}.webp`}
                alt=""
                width={1200}
                height={900}
                sizes="460px"
                loading="eager"
                draggable={false}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex flex-col gap-5 px-5 pb-8 pt-2 sm:flex-row sm:items-end sm:justify-between sm:px-10">
        <div className="min-h-44 max-w-xl sm:min-h-36" aria-live={spinning ? "off" : "polite"}>
          <h2 className="display text-2xl sm:text-3xl">{project.title}</h2>
          <p className="mt-2 leading-relaxed">{project.blurb}</p>
          {project.live && (
            <a
              className="mt-3 inline-block font-semibold underline underline-offset-4"
              href={project.live}
              target="_blank"
              rel="noreferrer"
            >
              Open {project.title}
            </a>
          )}
        </div>
        <div className="flex shrink-0 gap-2">
          <button type="button" className="control" onClick={() => goTo(front - 1)}>
            Previous
          </button>
          <button type="button" className="control" onClick={() => setSpinning(!spinning)}>
            {spinning ? "Pause" : "Spin"}
          </button>
          <button type="button" className="control" onClick={() => goTo(front + 1)}>
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
