"use client";

import type { MouseEvent, ReactNode } from "react";

import {
  SECTION_PATHS,
  scrollToSection,
  type SectionId
} from "@/lib/navigation";

interface SectionLinkProps {
  sectionId: SectionId;
  className?: string;
  ariaLabel?: string;
  onNavigate?: () => void;
  children: ReactNode;
}

const SectionLink = ({
  sectionId,
  className,
  ariaLabel,
  onNavigate,
  children
}: SectionLinkProps) => {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate?.();
    scrollToSection(sectionId, { smooth: true, updateHistory: true });
  };

  return (
    <a
      href={SECTION_PATHS[sectionId]}
      onClick={handleClick}
      aria-label={ariaLabel}
      className={className}
    >
      {children}
    </a>
  );
};

export default SectionLink;
