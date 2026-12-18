"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Logo } from "@/components/Logo";
import { NavHashLink } from "@/components/NavHashLink";
import { footerNav, site } from "@/content/site";

function SocialIcon({ type }: { type: "linkedin" | "youtube" | "x" }) {
  const common = {
    width: 16,
    height: 16,
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": true as const,
  };

  if (type === "linkedin") {
    return (
      <svg {...common}>
        <path d="M6.5 9H3.7v11.5H6.5V9ZM5.1 3.6A1.7 1.7 0 1 0 5.1 7a1.7 1.7 0 0 0 0-3.4ZM20.3 20.5h-2.8v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H10.8V9h2.7v1.6h.1c.4-.7 1.3-1.8 3.2-1.8 3.4 0 4 2.2 4 5.1v6.6Z" />
      </svg>
    );
  }
  if (type === "youtube") {
    return (
      <svg {...common}>
        <path d="M23 12.2s0-3.3-.4-4.8c-.2-.9-.9-1.6-1.8-1.8C18.4 5.2 12 5.2 12 5.2s-6.4 0-8.8.4c-.9.2-1.6.9-1.8 1.8C1 8.9 1 12.2 1 12.2s0 3.3.4 4.8c.2.9.9 1.6 1.8 1.8 2.4.4 8.8.4 8.8.4s6.4 0 8.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.5.4-4.8.4-4.8ZM9.8 15.5v-6.6l5.7 3.3-5.7 3.3Z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M18.2 3H21l-6.6 7.5L22 21h-5.5l-4.3-5.6L7 21H4.2l7-8L2.5 3H8l3.9 5.2L18.2 3Zm-1.9 16.2h1.5L8 4.7H6.4l9.9 14.5Z" />
    </svg>
  );
}

function AccordionChevron({ open }: { open: boolean }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 10 10"
      fill="none"
      aria-hidden
      className={`shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${open ? "rotate-180" : ""}`}
    >
      <path
        d="M2 3.5L5 6.5L8 3.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function NavColumn({
  title,
  items,
  open,
  onToggle,
}: {
  title: string;
  items: readonly { label: string; href: string }[];
  open: boolean;
  onToggle: () => void;
}) {
  const panelId = `footer-nav-${title.toLowerCase()}`;
  const reduceMotion = useReducedMotion();

  return (
    <div className="min-w-0 border-b border-white/15 last:border-b-0 lg:h-full lg:border-b-0 lg:border-r lg:border-white/20 lg:px-4 lg:text-center lg:last:border-r-0 xl:px-5">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-3 py-3.5 text-left lg:mb-4 lg:cursor-default lg:pointer-events-none lg:justify-center lg:py-0 lg:text-center"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
      >
        <span className="text-base font-bold text-white sm:text-lg lg:text-[20px]">
          {title}
        </span>
        <AccordionChevron open={open} />
      </button>

      {/* Desktop: always visible */}
      <ul className="hidden space-y-2.5 sm:space-y-3 lg:block lg:pb-0">
        {items.map((item) => (
          <li key={item.label} className="min-w-0">
            <NavHashLink
              href={item.href}
              className="block max-w-full whitespace-normal break-words text-sm leading-5 text-white transition-colors hover:text-white sm:text-[15px] lg:text-[15px] lg:leading-6"
            >
              {item.label}
            </NavHashLink>
          </li>
        ))}
      </ul>

      {/* Mobile: smooth accordion */}
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={panelId}
            key="panel"
            className="overflow-hidden lg:hidden"
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={
              reduceMotion
                ? { opacity: 0 }
                : { height: 0, opacity: 0 }
            }
            transition={
              reduceMotion
                ? { duration: 0.01 }
                : {
                    height: {
                      duration: 0.38,
                      ease: [0.22, 1, 0.36, 1],
                    },
                    opacity: {
                      duration: 0.28,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  }
            }
          >
            <ul className="space-y-2.5 pb-3.5 sm:space-y-3">
              {items.map((item) => (
                <li key={item.label} className="min-w-0">
                  <NavHashLink
                    href={item.href}
                    className="block max-w-full whitespace-normal break-words text-sm leading-5 text-white transition-colors hover:text-white sm:text-[15px]"
                  >
                    {item.label}
                  </NavHashLink>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function Footer() {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const columns = [
    { title: "Company", items: footerNav.company },
    { title: "Capabilities", items: footerNav.capabilities },
    { title: "Industries", items: footerNav.industries },
    { title: "Resources", items: footerNav.resources },
  ] as const;

  const toggleSection = (title: string) => {
    setOpenSection((current) => (current === title ? null : title));
  };

  return (
    <footer className="bg-black text-white">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-start gap-8 px-4 py-7 sm:px-6 md:grid-cols-2 md:gap-x-8 md:gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)_minmax(0,1fr)] lg:items-stretch lg:gap-8 lg:px-8 lg:py-8">
        <div className="mx-auto flex min-w-0 w-full max-w-sm flex-col items-center text-center md:mx-0 md:max-w-none md:items-start md:text-left lg:order-none">
          <Logo />
          <span className="mt-3 block h-0.5 w-12 bg-signal" aria-hidden />
          <p className="mt-5 max-w-sm text-base leading-relaxed text-white lg:text-lg lg:leading-[1.75]">
            {site.footerTagline}
          </p>
          <div className="mt-6 flex items-center justify-center gap-3 md:justify-start">
            <a
              href={site.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-signal hover:text-white"
              aria-label="LinkedIn"
            >
              <SocialIcon type="linkedin" />
            </a>
            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-signal hover:text-white"
              aria-label="YouTube"
            >
              <SocialIcon type="youtube" />
            </a>
            <a
              href={site.social.x}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-signal hover:text-white"
              aria-label="X"
            >
              <SocialIcon type="x" />
            </a>
          </div>
        </div>

        <div className="min-w-0 border-t border-white/15 md:col-span-2 md:order-3 lg:order-none lg:col-span-1 lg:grid lg:h-full lg:grid-cols-4 lg:items-stretch lg:justify-items-stretch lg:border-t-0 lg:border-x lg:border-white/20">
          {columns.map((column) => (
            <NavColumn
              key={column.title}
              title={column.title}
              items={column.items}
              open={openSection === column.title}
              onToggle={() => toggleSection(column.title)}
            />
          ))}
        </div>

        <div className="flex min-w-0 w-full flex-col items-center justify-start overflow-hidden text-center md:order-2 lg:order-none">
          <div
            className="h-[110px] w-[160px] sm:h-[140px] sm:w-[210px] lg:h-[150px] lg:w-[220px]"
            style={{
              backgroundImage: "url('/dotted-line-world-map-png.svg')",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
              backgroundSize: "contain",
            }}
            aria-hidden
          />

          <div className="-mt-2 w-[170px] max-w-full text-center sm:-mt-3 sm:w-[190px] lg:-mt-3 lg:w-[190px]">
            <p className="text-sm font-semibold uppercase leading-relaxed tracking-[0.14em] text-white sm:text-[14px] lg:text-[15px]">
              {site.footerMapLabel}
            </p>

            <span className="mx-auto mt-2 block h-0.5 w-12 bg-signal" aria-hidden />
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-3 border-t border-white/40 px-4 py-4 text-sm text-white sm:grid-cols-3 sm:gap-8 sm:px-6 sm:py-5 sm:text-[13px] lg:px-8">
        <p className="text-center">{site.copyright}</p>

        <div className="flex flex-col items-center justify-center text-center">
          <p className="font-medium text-white">{site.footerCenter}</p>
          <span className="mt-1.5 block h-0.5 w-10 bg-signal" aria-hidden />
        </div>

        <p className="text-center">{site.footerRight}</p>
      </div>
    </footer>
  );
}
