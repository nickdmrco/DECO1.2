"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { LogoHorizontal } from "@/components/brand/Logo";
import { ArrowRight, ButtonLink } from "@/components/site/Button";
import { nav } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Header() {
  const pathname = usePathname();
  const [condensed, setCondensed] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  /* Condense past the fold, and get out of the way entirely on the way down —
     the page is the thing worth looking at. Coming back up brings it back. */
  const lastY = useRef(0);
  useMotionValueEvent(scrollY, "change", (y) => {
    setCondensed(y > 24);
    const goingDown = y > lastY.current;
    setHidden(goingDown && y > 320 && !open);
    lastY.current = y;
  });

  // Lock the page behind the mobile panel while it's open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter,transform] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
        condensed || open
          ? "bg-deep/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md"
          : "bg-transparent"
      }`}
      style={{
        ["--header-h" as string]: "5.5rem",
        transform: hidden ? "translateY(-100%)" : "translateY(0)",
      }}
    >
      {/* Sits behind the bar, so the lockup never reads against the field. */}
      <div
        aria-hidden="true"
        className={`header-scrim pointer-events-none absolute inset-x-0 top-0 h-[7.5rem] transition-opacity duration-500 ${
          condensed || open ? "opacity-0" : "opacity-100"
        }`}
      />

      <div className="relative flex items-center justify-between px-[var(--gut)]">
        <motion.div
          className="flex items-center py-5"
          animate={{ scale: condensed ? 0.88 : 1 }}
          style={{ transformOrigin: "left center" }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <Link href="/" aria-label="DECO Ventures — home" className="inline-flex">
            <LogoHorizontal size={30} />
          </Link>
        </motion.div>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className="relative px-4 py-2 text-[0.9375rem] font-medium text-surf/85 transition-colors hover:text-surf"
            >
              {item.label}
              {isActive(item.href) ? (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute inset-x-4 -bottom-0.5 h-[3px] rounded-full bg-kelp"
                  transition={{ duration: 0.45, ease: EASE }}
                />
              ) : null}
            </Link>
          ))}
          <ButtonLink href="/contact" size="sm" className="ml-3">
            Request a consultation
            <ArrowRight />
          </ButtonLink>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-surf md:hidden"
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {/* Three bars folding into a cross. Transforms, not path morphing:
              an SVG path animated from no initial `d` renders as invalid. */}
          <span aria-hidden="true" className="relative block h-4 w-6">
            {[
              { top: 0, rotate: 45, y: 7 },
              { top: 7, rotate: 0, y: 0 },
              { top: 14, rotate: -45, y: -7 },
            ].map((bar, i) => (
              <motion.span
                key={bar.top}
                className="absolute left-0 block h-[2px] w-6 rounded-full bg-blue"
                style={{ top: bar.top }}
                animate={
                  open
                    ? { y: bar.y, rotate: bar.rotate, opacity: i === 1 ? 0 : 1 }
                    : { y: 0, rotate: 0, opacity: 1 }
                }
                transition={{ duration: 0.35, ease: EASE }}
              />
            ))}
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            key="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="overflow-hidden border-t border-line bg-deep md:hidden"
          >
            <nav aria-label="Mobile" className="px-[var(--gut)] py-6">
              <ul className="flex flex-col">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + i * 0.05, duration: 0.4, ease: EASE }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block border-b border-line py-4 text-h3 text-surf"
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <ButtonLink href="/contact" onClick={() => setOpen(false)} className="mt-6 w-full">
                Request a consultation
                <ArrowRight />
              </ButtonLink>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
