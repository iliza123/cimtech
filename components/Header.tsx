"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/Button";
import { Logo } from "@/components/Logo";
import { NavHashLink } from "@/components/NavHashLink";
import { nav } from "@/content/site";

const easeOut = [0.22, 1, 0.36, 1] as const;

function Chevron({ open }: { open?: boolean }) {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      aria-hidden
      className={`ml-1 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? "rotate-180" : ""}`}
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

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [ported, setPorted] = useState(false);
  const mobilePanelRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    setPorted(true);
  }, []);

  useEffect(() => {
    setOpen(false);
    setActiveMenu(null);
    setMobileExpanded(null);
  }, [pathname]);

  // Lock background scroll only — do not shift body (that parks a non-sticky
  // header + menu above the viewport when opened mid-page).
  useEffect(() => {
    if (!open) return;

    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    setMobileExpanded(null);

    requestAnimationFrame(() => {
      mobilePanelRef.current?.scrollTo({ top: 0, behavior: "auto" });
    });

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Transparent at top on every page; solid dark bar after scroll (or mobile menu open).
  const solid = scrolled || open;

  const closeMenus = () => {
    setActiveMenu(null);
    setMobileExpanded(null);
    setOpen(false);
  };

  const toggleMobileSection = (label: string) => {
    setMobileExpanded((current) => (current === label ? null : label));
  };

  const mobileDrawer = ported
    ? createPortal(
        <AnimatePresence>
          {open ? (
            <motion.div
              key="mobile-nav"
              id="mobile-nav"
              ref={mobilePanelRef}
              className="fixed inset-x-0 bottom-0 top-[65px] z-[55] overflow-y-auto overscroll-contain bg-[#0b1220] sm:top-[73px] xl:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={
                reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={
                reduceMotion
                  ? { duration: 0.01 }
                  : { duration: 0.34, ease: easeOut }
              }
            >
              <nav className="flex flex-col py-1" aria-label="Mobile">
                {nav.map((item) => {
                  const hasChildren =
                    "children" in item && !!item.children?.length;
                  const expanded = mobileExpanded === item.label;

                  return (
                    <div
                      key={`m-${item.label}`}
                      className="border-b border-white/10"
                    >
                      {hasChildren ? (
                        <>
                          <div className="flex items-stretch">
                            <Link
                              href={item.href}
                              onClick={closeMenus}
                              className="min-w-0 flex-1 px-4 py-3.5 text-[15px] font-medium text-white"
                            >
                              {item.label}
                            </Link>
                            <button
                              type="button"
                              className="flex shrink-0 items-center justify-center px-4 text-white"
                              aria-expanded={expanded}
                              aria-controls={`mobile-section-${item.label}`}
                              onClick={() => toggleMobileSection(item.label)}
                            >
                              <span className="sr-only">
                                {expanded ? "Collapse" : "Expand"} {item.label}
                              </span>
                              <Chevron open={expanded} />
                            </button>
                          </div>
                          <AnimatePresence initial={false}>
                            {expanded ? (
                              <motion.div
                                id={`mobile-section-${item.label}`}
                                key={`section-${item.label}`}
                                className="overflow-hidden"
                                initial={
                                  reduceMotion
                                    ? false
                                    : { height: 0, opacity: 0 }
                                }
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
                                          duration: 0.36,
                                          ease: easeOut,
                                        },
                                        opacity: {
                                          duration: 0.26,
                                          ease: easeOut,
                                        },
                                      }
                                }
                              >
                                <div className="pb-2">
                                  {item.children.map((child) => (
                                    <NavHashLink
                                      key={child.href}
                                      href={child.href}
                                      onNavigate={closeMenus}
                                      className="block px-4 py-2.5 pl-8 text-sm text-white/85 transition-colors hover:text-white"
                                    >
                                      {child.label}
                                    </NavHashLink>
                                  ))}
                                </div>
                              </motion.div>
                            ) : null}
                          </AnimatePresence>
                        </>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={closeMenus}
                          className="flex items-center px-4 py-3.5 text-[15px] font-medium text-white"
                        >
                          {item.label}
                        </Link>
                      )}
                    </div>
                  );
                })}
                <div className="p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                  <Button href="/contact" className="w-full">
                    Get a Quote
                  </Button>
                </div>
              </nav>
            </motion.div>
          ) : null}
        </AnimatePresence>,
        document.body
      )
    : null;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[60] transition-colors duration-300 ${
          solid
            ? "border-b border-white/10 bg-[#070d16]/95 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[65px] w-full max-w-[1400px] items-center justify-between gap-3 px-4 sm:h-[73px] sm:gap-4 sm:px-6 lg:px-8">
          <Logo />

          <nav
            className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 xl:flex xl:gap-1"
            aria-label="Primary"
          >
            {nav.map((item) => {
              const isActive =
                (item.label === "Resources" && pathname.startsWith("/newsletter")) ||
                (item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href) &&
                    !(item.label === "Careers" && pathname === "/contact"));
              const hasChildren = "children" in item && item.children;

              return (
                <div
                  key={`${item.label}-${item.href}`}
                  className="relative"
                  onMouseEnter={() =>
                    hasChildren ? setActiveMenu(item.label) : setActiveMenu(null)
                  }
                  onMouseLeave={() => setActiveMenu(null)}
                >
                  <Link
                    href={item.href}
                    className={`flex items-center whitespace-nowrap px-2 py-2 text-sm font-medium transition-colors xl:px-2.5 ${
                      isActive
                        ? "text-signal"
                        : "text-white hover:text-white"
                    }`}
                  >
                    {item.label}
                    {hasChildren && <Chevron open={activeMenu === item.label} />}
                  </Link>
                  {isActive && item.label !== "Careers" && (
                    <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-signal xl:left-2.5 xl:right-2.5" />
                  )}

                  {hasChildren && activeMenu === item.label && (
                    <div className="absolute left-0 top-full z-50 min-w-[220px] max-w-[min(280px,90vw)] border border-white/10 bg-[#121a2a] py-2 shadow-xl">
                      {item.children.map((child) => (
                        <NavHashLink
                          key={child.href}
                          href={child.href}
                          onNavigate={closeMenus}
                          className="block px-4 py-2.5 text-sm text-white transition-colors hover:bg-white/5 hover:text-white"
                        >
                          {child.label}
                        </NavHashLink>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <span className="hidden xl:inline-flex">
              <Button href="/contact" size="sm">
                Get a Quote
              </Button>
            </span>

            <button
              type="button"
              className="inline-flex shrink-0 items-center gap-2 rounded-md border border-white/25 px-3 py-2 text-sm font-semibold uppercase tracking-wide text-white xl:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      {/* Preserve document flow — fixed header is out of flow. */}
      <div className="h-[65px] sm:h-[73px]" aria-hidden />

      {mobileDrawer}
    </>
  );
}
