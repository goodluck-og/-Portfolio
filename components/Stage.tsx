"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { projects, site } from "@/lib/data";
import { angleTo, frontIndex, ringRadius } from "@/lib/ring";

const COUNT = projects.length;
const STEP = 360 / COUNT;
const SPIN = 0.008; // degrees per ms while idle

// In card widths, so CSS can size the ring before any script runs. Rounded so server and browser agree.
const RADIUS = ringRadius(COUNT, 1, 0.12).toFixed(4);
const ringTransform = (angle: number) =>
  `translateZ(calc(var(--card) * -${RADIUS})) rotateX(-9deg) rotateY(${angle}deg)`;

/** Hero: a drag-to-spin ring of projects. The stage takes the colour of the one in front. */
export default function Stage() {
  const ring = useRef<HTMLDivElement>(null);
  const angle = useRef(0);
  const target = useRef<number | null>(null);
  const drag = useRef<{ x: number; from: number; moved: boolean } | null>(null);
  const justDragged = useRef(false);
  const [front, setFront] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const project = projects[front];

  useEffect(() => {
    setSpinning(!matchMedia("(prefers-reduced-motion: reduce)").matches);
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
        ring.current.style.transform = ringTransform(angle.current);
      }
      setFront(frontIndex(angle.current, COUNT));
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [spinning]);

  const goTo = (index: number) => {
    setSpinning(false);
    target.current = angleTo((index + COUNT) % COUNT, angle.current, COUNT);
  };

  // Counts from where the ring is heading, so quick presses add up.
  const step = (by: number) => goTo(frontIndex(target.current ?? angle.current, COUNT) + by);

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
        style={{ minHeight: "calc(var(--card) * 0.98)" }}
        role="group"
        aria-roledescription="carousel"
        aria-label="Projects"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          justDragged.current = false;
          drag.current = { x: e.clientX, from: angle.current, moved: false };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          const dx = e.clientX - d.x;
          if (!d.moved && Math.abs(dx) > 6) {
            d.moved = true;
            // Only a real drag stops a turn. It takes over from where the ring is now.
            target.current = null;
            d.x = e.clientX;
            d.from = angle.current;
            // Capture only once it is a real drag, so plain clicks still reach the cards.
            e.currentTarget.setPointerCapture(e.pointerId);
          }
          const card = ring.current?.firstElementChild as HTMLElement | null;
          if (d.moved && card) angle.current = d.from + ((e.clientX - d.x) / card.offsetWidth) * STEP;
        }}
        onPointerUp={release}
        onPointerCancel={release}
        onPointerLeave={release}
      >
        <div ref={ring} className="ring absolute left-1/2 top-[42%]" style={{ transform: ringTransform(0) }}>
          {projects.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              aria-label={`Show ${p.title}`}
              aria-current={i === front}
              onClick={(e) => {
                // detail is 0 for keyboard clicks, which are never the end of a drag.
                if (!justDragged.current || e.detail === 0) goTo(i);
              }}
              className="absolute overflow-hidden rounded-xl"
              style={{
                width: "var(--card)",
                height: "calc(var(--card) * 0.75)",
                left: "calc(var(--card) / -2)",
                top: "calc(var(--card) * -0.375)",
                transform: `rotateY(${i * STEP}deg) translateZ(calc(var(--card) * ${RADIUS}))`,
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
          <button type="button" className="control" onClick={() => step(-1)}>
            Previous
          </button>
          <button type="button" className="control" onClick={() => setSpinning(!spinning)}>
            {spinning ? "Pause" : "Spin"}
          </button>
          <button type="button" className="control" onClick={() => step(1)}>
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
