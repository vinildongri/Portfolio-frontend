export type SectionId =
  | "home"
  | "about"
  | "overview"
  | "skills"
  | "projects"
  | "freelancing"
  | "responsibility"
  | "achievements"
  | "activities"
  | "contact";

export const SECTION_ORDER: SectionId[] = [
  "home",
  "about",
  "skills",
  "projects",
  "responsibility",
  "achievements",
  "activities",
  "freelancing",
  "overview",
  "contact"
];

export const ROUTE_SECTIONS: SectionId[] = [...SECTION_ORDER];

export const SECTION_PATHS: Record<SectionId, string> = {
  home: "/",
  about: "/about",
  overview: "/overview",
  skills: "/skills",
  projects: "/projects",
  freelancing: "/freelancing",
  responsibility: "/responsibility",
  achievements: "/achievements",
  activities: "/activities",
  contact: "/contact"
};

export function isSectionId(value: string): value is SectionId {
  return (SECTION_ORDER as string[]).includes(value);
}

export function getSectionFromPathname(pathname: string): SectionId {
  const clean = pathname.replace(/^\/+|\/+$/g, "").toLowerCase();
  if (!clean) return "home";
  return isSectionId(clean) ? clean : "home";
}

let programScrollLockUntil = 0;

export function lockScrollSpy(durationMs = 850): void {
  programScrollLockUntil = Date.now() + durationMs;
}

export function isScrollSpyLocked(): boolean {
  return Date.now() < programScrollLockUntil;
}

export function scrollToSection(
  sectionId: SectionId,
  options: { smooth?: boolean; updateHistory?: boolean } = {}
): void {
  if (typeof window === "undefined") return;

  const { smooth = true, updateHistory = true } = options;
  const targetPath = SECTION_PATHS[sectionId];

  if (updateHistory && window.location.pathname !== targetPath) {
    window.history.pushState(null, "", targetPath);
  }

  lockScrollSpy(smooth ? 850 : 250);

  if (sectionId === "home") {
    window.scrollTo({
      top: 0,
      behavior: smooth ? "smooth" : "auto"
    });
    return;
  }

  const element = document.getElementById(sectionId);
  if (!element) return;

  const headerOffset = 76;
  const targetTop =
    element.getBoundingClientRect().top + window.scrollY - headerOffset;

  window.scrollTo({
    top: Math.max(0, targetTop),
    behavior: smooth ? "smooth" : "auto"
  });
}
