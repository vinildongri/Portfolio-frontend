"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Mail, Menu, Moon, Sun, X } from "lucide-react";

import SectionLink from "@/components/SectionLink";
import { useTheme } from "@/context/ThemeContext";
import {
  SECTION_ORDER,
  SECTION_PATHS,
  getSectionFromPathname,
  isScrollSpyLocked,
  scrollToSection,
  type SectionId
} from "@/lib/navigation";

interface NavItem {
  label: string;
  id: SectionId;
}

const primaryLinks: NavItem[] = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Freelancing", id: "freelancing" }
];

const secondaryLinks: NavItem[] = [
  { label: "Overview", id: "overview" },
  { label: "Responsibility", id: "responsibility" },
  { label: "Achievements", id: "achievements" },
  { label: "Activities", id: "activities" }
];

const allMobileLinks: NavItem[] = [
  ...primaryLinks,
  ...secondaryLinks,
  { label: "Contact", id: "contact" }
];

const CrayonOval = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 110 46"
    fill="none"
    className="pointer-events-none absolute inset-0 w-full h-full"
  >
    <ellipse
      cx="55"
      cy="23"
      rx="50"
      ry="18"
      transform="rotate(-1.8 55 23)"
      stroke="#C67B66"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeDasharray="240 6"
    />
  </svg>
);

interface HeaderProps {
  initialSection?: SectionId;
}

const Header = ({ initialSection = "home" }: HeaderProps) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [activeId, setActiveId] = useState<SectionId>(initialSection);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const moreRef = useRef<HTMLLIElement | null>(null);
  const { darkMode, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, scrollTop / docHeight) : 0;
      setScrollProgress(progress);
      setIsScrolled(scrollTop > 12);

      if (isScrollSpyLocked()) return;

      const offset = 140;
      let current: SectionId = "home";
      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = id;
        }
      }

      setActiveId(current);

      const nextPath = SECTION_PATHS[current];
      if (window.location.pathname !== nextPath) {
        window.history.replaceState(null, "", nextPath);
      }
    };

    const handlePopState = () => {
      const target = getSectionFromPathname(window.location.pathname);
      setActiveId(target);
      setIsMobileOpen(false);
      setIsMoreOpen(false);
      scrollToSection(target, { smooth: true, updateHistory: false });
    };

    if (initialSection === "home") {
      handleScroll();
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("popstate", handlePopState);
    };
  }, [initialSection]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
        setIsMoreOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMoreOpen(false);
        setIsMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isSecondaryActive = secondaryLinks.some((item) => item.id === activeId);

  return (
    <header className="sticky top-0 z-50">
      <div
        className={`relative z-50 transition-all duration-300 border-b ${
          isScrolled
            ? "bg-[#F8F3E8]/90 dark:bg-[#14161A]/90 border-[#CFC6B6] dark:border-gray-800 shadow-[0_8px_24px_-18px_rgba(38,33,26,0.35)]"
            : "bg-[#F8F3E8]/85 dark:bg-[#14161A]/85 border-[#DED6C6] dark:border-gray-800/80"
        } backdrop-blur-xl`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-[72px] flex items-center justify-between gap-4">
          {/* Brand Monogram + Name */}
          <SectionLink
            sectionId="home"
            onNavigate={() => {
              setActiveId("home");
              setIsMoreOpen(false);
              setIsMobileOpen(false);
            }}
            className="group flex items-center gap-3 shrink-0"
          >
            <span className="w-9 h-9 rounded-[6px] border border-[#1C3D63] dark:border-[#9BC0EB]/60 bg-[#EFE8D9] dark:bg-[#1E232C] shadow-[2px_2px_0_rgba(28,61,99,0.22)] flex items-center justify-center font-serifDisplay font-bold text-sm text-[#1C3D63] dark:text-[#9BC0EB] transition-transform duration-200 group-hover:-translate-y-0.5">
              VD
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-serifDisplay text-lg sm:text-xl font-bold tracking-tight text-[#1E2022] dark:text-[#F3EFE6]">
                Vineel Dongri
              </span>
              <span className="hidden xl:inline font-serifDisplay italic text-xs text-[#6E675C] dark:text-gray-400">
                {"// Portfolio"}
              </span>
            </div>
          </SectionLink>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden gt1000:flex items-center"
          >
            <ul className="flex items-center gap-1.5 font-editorialSans text-[13px] font-medium text-[#3A3630] dark:text-gray-300">
              {primaryLinks.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <SectionLink
                      sectionId={item.id}
                      onNavigate={() => setActiveId(item.id)}
                      className={`relative inline-flex items-center justify-center px-3.5 py-1.5 rounded-full transition-colors ${
                        isActive
                          ? "text-[#1C3D63] dark:text-[#9BC0EB] font-semibold"
                          : "hover:text-[#1C3D63] dark:hover:text-white"
                      }`}
                    >
                      {isActive && <CrayonOval />}
                      <span>{item.label}</span>
                    </SectionLink>
                  </li>
                );
              })}

              {/* More Dropdown for Secondary Portfolio Sections */}
              <li ref={moreRef} className="relative">
                <button
                  type="button"
                  onClick={() => setIsMoreOpen((prev) => !prev)}
                  aria-expanded={isMoreOpen}
                  aria-haspopup="menu"
                  aria-label="Toggle additional sections menu"
                  className={`relative inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full transition-colors ${
                    isSecondaryActive || isMoreOpen
                      ? "text-[#1C3D63] dark:text-[#9BC0EB] font-semibold"
                      : "hover:text-[#1C3D63] dark:hover:text-white"
                  }`}
                >
                  {isSecondaryActive && <CrayonOval />}
                  <span>More</span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${
                      isMoreOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isMoreOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      transition={{ duration: 0.18 }}
                      className="absolute right-0 mt-2.5 w-48 rounded-[8px] border border-[#8E8475] dark:border-gray-700 bg-[#FAF6EC] dark:bg-[#1B1F27] shadow-[4px_4px_0_rgba(58,52,44,0.14)] py-1.5 z-50"
                    >
                      {secondaryLinks.map((subItem) => {
                        const isSubActive = activeId === subItem.id;
                        return (
                          <SectionLink
                            key={subItem.id}
                            sectionId={subItem.id}
                            onNavigate={() => {
                              setActiveId(subItem.id);
                              setIsMoreOpen(false);
                            }}
                            className={`flex items-center justify-between px-4 py-2 text-[13px] transition-colors ${
                              isSubActive
                                ? "font-semibold text-[#1C3D63] dark:text-[#9BC0EB] bg-[#EFE8D9]/80 dark:bg-gray-800/80"
                                : "text-[#3A3630] dark:text-gray-300 hover:bg-[#EFE8D9]/60 dark:hover:bg-gray-800/60"
                            }`}
                          >
                            <span>{subItem.label}</span>
                            {isSubActive && (
                              <span className="w-1.5 h-1.5 rounded-full bg-[#C67B66]" />
                            )}
                          </SectionLink>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            </ul>
          </nav>

          {/* Right Actions: Contact CTA + Theme Toggle + Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <SectionLink
              sectionId="contact"
              onNavigate={() => setActiveId("contact")}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-[6px] border border-[#244E7A] text-white text-[13px] font-semibold crayon-btn-blue hover:-translate-y-0.5 transition-all duration-200"
            >
              <Mail size={14} />
              <span>Contact</span>
            </SectionLink>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="w-9 h-9 rounded-[6px] border border-[#8D8476]/80 dark:border-gray-700 flex items-center justify-center text-[#453F37] dark:text-gray-200 crayon-btn-paper hover:-translate-y-0.5 transition-all duration-200"
            >
              {darkMode ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <button
              type="button"
              onClick={() => setIsMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileOpen}
              className="inline-flex gt1000:hidden w-9 h-9 rounded-[6px] border border-[#8D8476]/80 dark:border-gray-700 items-center justify-center text-[#2F2D29] dark:text-gray-200 crayon-btn-paper"
            >
              {isMobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        {/* Subtle Crayon Scroll Progress Line */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-transparent overflow-hidden"
        >
          <div
            className="h-full bg-gradient-to-r from-[#C67B66] via-[#3A72AE] to-[#1C3D63] transition-[width] duration-150"
            style={{ width: `${scrollProgress * 100}%` }}
          />
        </div>
      </div>

      {/* Mobile Scrim + Frosted Liquid Glass Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setIsMobileOpen(false)}
              className="gt1000:hidden fixed inset-x-0 top-[74px] bottom-0 z-30 bg-[#2A241B]/20 dark:bg-black/45 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="gt1000:hidden absolute top-full left-0 right-0 z-40 border-b border-[#CFC6B6] dark:border-gray-700 bg-[#FAF6EC]/85 dark:bg-[#14161A]/85 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_18px_36px_-12px_rgba(38,33,26,0.32)]"
            >
              <div className="px-5 py-4 grid grid-cols-2 gap-2.5">
                {allMobileLinks.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <SectionLink
                      key={item.id}
                      sectionId={item.id}
                      onNavigate={() => {
                        setActiveId(item.id);
                        setIsMobileOpen(false);
                      }}
                      className={`px-3.5 py-2.5 rounded-[6px] border text-sm font-editorialSans text-center transition-all ${
                        isActive
                          ? "border-[#C67B66] bg-[#EFE8D9]/95 dark:bg-[#1F2530]/95 font-semibold text-[#1C3D63] dark:text-[#9BC0EB] shadow-sm"
                          : "border-[#D6CEC0] dark:border-gray-700 bg-[#FAF6EC]/90 dark:bg-[#1A1E26]/90 text-[#2F2D29] dark:text-gray-200 hover:border-[#8D8476]"
                      }`}
                    >
                      {item.label}
                    </SectionLink>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
