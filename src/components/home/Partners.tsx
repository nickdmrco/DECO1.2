"use client";

import { useEffect, useRef } from "react";
import { Mark } from "@/components/brand/Logo";
import { partners } from "@/lib/site";

/* ══════════════════════════════════════════════════════════════════════
   The tape.

   A seamless marquee of the strategic partners that drifts on its own and
   is nudged by how fast you are scrolling — so the page feels like it has
   momentum rather than a loop playing beside it. Partner names separated
   by the mark, which is the only ornament the brand owns.

   One rAF loop driving a single transform. Reduced motion gets a static,
   wrapped row instead.
   ══════════════════════════════════════════════════════════════════════ */
export function Partners() {
  const track = useRef<HTMLDivElement>(null);
  const reducedRef = useRef(false);

  useEffect(() => {
    reducedRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedRef.current) return;

    const el = track.current;
    if (!el) return;

    let offset = 0;
    let velocity = 0;
    let segWidth = 0;
    let lastY = window.scrollY;
    let raf = 0;

    const measure = () => {
      const seg = el.querySelector<HTMLElement>("[data-seg]");
      segWidth = seg ? seg.getBoundingClientRect().width : 0;
    };

    const frame = () => {
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;

      if (segWidth) {
        /* Ease toward the scroll delta so a flick nudges the tape and then
           it settles back to its own drift. */
        velocity += (dy * 0.55 - velocity) * 0.08;
        offset -= 0.4 + velocity;
        if (offset <= -segWidth) offset += segWidth;
        if (offset > 0) offset -= segWidth;
        el.style.transform = `translate3d(${offset}px,0,0)`;
      }
      raf = requestAnimationFrame(frame);
    };

    measure();
    raf = requestAnimationFrame(frame);
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const segment = (
    <div data-seg className="flex shrink-0 items-center gap-[2.125rem] pr-[2.125rem]">
      {partners.map((partner) => (
        <span key={partner} className="flex shrink-0 items-center gap-[2.125rem]">
          <span className="label whitespace-nowrap text-muted">{partner}</span>
          <Mark className="h-3 w-3 shrink-0 opacity-60" />
        </span>
      ))}
    </div>
  );

  return (
    <section
      data-ground="deep"
      className="border-y border-line py-[clamp(2.5rem,6vh,4.5rem)]"
      aria-labelledby="partners"
    >
      <h2 id="partners" className="sr-only">
        Strategic partners
      </h2>

      {/* Static and wrapped when motion is reduced; the tape is decoration. */}
      <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 px-[var(--gut)] motion-reduce:flex hidden">
        {partners.map((partner) => (
          <li key={partner} className="label text-muted">
            {partner}
          </li>
        ))}
      </ul>

      <div className="overflow-hidden motion-reduce:hidden" aria-hidden="true">
        <div ref={track} className="flex w-max will-change-transform">
          {segment}
          {segment}
          {segment}
          {segment}
        </div>
      </div>
    </section>
  );
}
