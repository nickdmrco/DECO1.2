"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { ArrowRight, ButtonLink } from "@/components/site/Button";
import { services } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger);

/* The rail: six practice areas travelling sideways while the section is
   pinned. Below `lg`, and whenever the reader asks for reduced motion, it
   degrades to an ordinary swipeable row -- no pin, no scrub. */
export function ServiceRail() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          pinned: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        },
        () => {
          const el = track.current;
          const sec = section.current;
          if (!el || !sec) return;

          const distance = () => Math.max(0, el.scrollWidth - window.innerWidth + 96);

          const tween = gsap.to(el, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: sec,
              start: "top top",
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 0.6,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (progress.current) {
                  progress.current.style.transform = `scaleX(${self.progress})`;
                }
                if (counter.current) {
                  const index = Math.min(
                    services.length,
                    Math.floor(self.progress * services.length) + 1,
                  );
                  counter.current.textContent = String(index).padStart(2, "0");
                }
              },
            },
          });
          return () => {
            tween.scrollTrigger?.kill();
            tween.kill();
          };
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={section}
      id="what-we-do"
      aria-labelledby="what-we-do-title"
      data-ground="void"
      className="relative overflow-hidden py-[var(--section-y)] lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0"
    >
      <div className="w-full px-[var(--gut)]">
        <div className="flex flex-wrap items-baseline justify-between gap-6">
          <p className="tag label text-kelp">What we do</p>
          <p className="label tabular text-muted">
            <span ref={counter} className="text-surf">
              01
            </span>{" "}
            / {String(services.length).padStart(2, "0")}
          </p>
        </div>

        <div className="mt-7 flex flex-wrap items-end justify-between gap-6">
          <h2 id="what-we-do-title" className="max-w-[18ch] text-h2 text-surf">
            Securing your tomorrow
          </h2>
          <ButtonLink href="/services" variant="ghostLight" size="sm" className="shrink-0">
            All services
            <ArrowRight />
          </ButtonLink>
        </div>
      </div>

      <div className="mt-12 lg:mt-14">
        <ul
          ref={track}
          /* Stacked below lg, so nothing is hidden off the side of a phone. The
             pinned horizontal rail only exists at lg and up, which is also the
             only place the GSAP branch runs. */
          className="grid gap-x-[clamp(1.75rem,6vw,6.875rem)] gap-y-14 px-[var(--gut)] sm:grid-cols-2 lg:flex lg:grid-cols-none"
        >
          {services.map((service, i) => (
            <li
              key={service.slug}
              className="group w-full lg:w-[min(62vw,44rem)] lg:shrink-0"
            >
              <Link
                href={`/services#${service.slug}`}
                className="flex h-full flex-col border-t border-line pt-6 transition-colors duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:border-kelp"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="label text-kelp">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {/* The brand icon stays, but subordinate to the type. */}
                  <ServiceIcon
                    slug={service.slug}
                    className="h-7 w-7 opacity-55 transition-opacity duration-500 group-hover:opacity-100"
                    blue="var(--color-blue)"
                  />
                </div>

                <h3 className="mt-6 text-panel text-surf lg:mt-8">{service.title}</h3>

                <p className="mt-5 max-w-[46ch] text-body text-muted">
                  {service.summary}
                </p>
                {service.note ? (
                  <p className="mt-3 max-w-[46ch] text-[0.8125rem] leading-[1.5] text-muted/70">
                    {service.note}
                  </p>
                ) : null}

                <ul className="mt-6 flex flex-wrap gap-2">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="border border-line px-3.5 py-2 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-muted transition-colors duration-400 group-hover:border-line hover:border-kelp hover:text-kelp"
                    >
                      {point}
                    </li>
                  ))}
                </ul>

                <span className="mt-auto inline-flex items-center gap-2 pt-8 text-[0.9375rem] text-kelp">
                  Read more
                  <ArrowRight />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Rail progress, drawn as the split bar. */}
      <div
        aria-hidden="true"
        className="mt-10 hidden h-px w-full bg-line px-[var(--gut)] lg:block"
      >
        <span
          ref={progress}
          /* inline transform, not a scale utility: Tailwind v4 writes the
             `scale` property, which would win over GSAP's transform */
          style={{ transform: "scaleX(0)" }}
          className="split-bar block h-full origin-left"
        />
      </div>
    </section>
  );
}
