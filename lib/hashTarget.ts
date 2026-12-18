const HEADER_OFFSET = 104;

/** Child hashes that belong to a parent section (scroll the section, not a list row). */
const HASH_TO_SECTION: Record<string, string> = {
  // /services — ServiceOfferings
  "npi-prototype": "offerings",
  "product-dev": "offerings",
  repeat: "offerings",
  dfm: "offerings",
  "zero-inventory": "offerings",
  integration: "offerings",
  engineering: "offerings",
  // /capabilities — CapabilitiesProcesses
  cnc: "processes",
  injection: "processes",
  fabrication: "processes",
  "3d-printing": "processes",
  assembly: "processes",
  qa: "processes",
};

export function resolveHashElement(hash: string): HTMLElement | null {
  if (!hash) return null;
  const sectionId = HASH_TO_SECTION[hash];
  if (sectionId) {
    return document.getElementById(sectionId);
  }
  return document.getElementById(hash);
}

export function scrollToHashTarget(hash: string) {
  const el = resolveHashElement(hash);
  if (!el) return;

  const preferReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
  window.scrollTo({
    top: Math.max(0, top),
    behavior: preferReduced ? "auto" : "smooth",
  });
}
