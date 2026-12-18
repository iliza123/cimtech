"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";
import { scrollToHashTarget } from "@/lib/hashTarget";

type NavHashLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
  /** Called after navigation (e.g. close menus). */
  onNavigate?: () => void;
};

/** Link that smoothly scrolls to `#hash` targets on the current page. */
export function NavHashLink({
  href,
  className,
  children,
  onNavigate,
}: NavHashLinkProps) {
  const pathname = usePathname();
  const hashIndex = href.indexOf("#");
  const hasHash = hashIndex !== -1;

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!hasHash) {
      onNavigate?.();
      return;
    }

    const path = href.slice(0, hashIndex) || "/";
    const hash = href.slice(hashIndex + 1);
    if (!hash || pathname !== path) {
      onNavigate?.();
      return;
    }

    e.preventDefault();
    const next = `#${hash}`;
    if (window.location.hash !== next) {
      window.history.pushState(null, "", `${path}${next}`);
    }
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    scrollToHashTarget(hash);
    onNavigate?.();
  };

  return (
    <Link href={href} scroll={!hasHash} onClick={onClick} className={className}>
      {children}
    </Link>
  );
}
