"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { motion, type Variants } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Mail, Rocket } from "lucide-react";
import { FaCode, FaPaintBrush, FaServer, FaVideo } from "react-icons/fa";

import CrayonUnderline from "@/components/CrayonUnderline";
import CrayonWindowBar from "@/components/CrayonWindowBar";
import SectionLink from "@/components/SectionLink";

interface FreelanceService {
  icon: ReactNode;
  title: string;
  details: string;
  tags: string[];
}

interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

const YANDU_URL = "https://www.yandu.in/";

const services: FreelanceService[] = [
  {
    icon: <FaCode className="text-[#1C3D63] dark:text-[#9BC0EB]" />,
    title: "Web & App Development",
    details:
      "Production Next.js, React, MERN web platforms, and Kotlin Android apps engineered for speed and scale.",
    tags: ["Next.js", "MERN", "Kotlin"]
  },
  {
    icon: <FaServer className="text-[#528962] dark:text-emerald-400" />,
    title: "API & Backend Systems",
    details:
      "Secure REST APIs, real-time WebSockets, multi-role auth, and MongoDB / PostgreSQL database architectures.",
    tags: ["Node.js", "REST APIs", "PostgreSQL"]
  },
  {
    icon: <FaPaintBrush className="text-[#D96B27] dark:text-[#FF9E44]" />,
    title: "UI/UX & Brand Design",
    details:
      "Conversion-focused product interfaces, responsive design systems, and crisp logo & brand identities.",
    tags: ["UI/UX", "Logo Design", "Design Systems"]
  },
  {
    icon: <FaVideo className="text-[#B87D3B] dark:text-amber-300" />,
    title: "AI, Video & Growth",
    details:
      "Generative AI integrations, workflow automation, high-impact video editing, and SEO growth positioning.",
    tags: ["Gen AI", "Video Editing", "SEO"]
  }
];

const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Consultation & Scope",
    description:
      "Share your goals, timeline, and deliverables directly to establish a clear, transparent project scope."
  },
  {
    step: "02",
    title: "24-Hour Specialist Match",
    description:
      "Connect quickly with pre-vetted engineers, designers, or media specialists tailored to your stack."
  },
  {
    step: "03",
    title: "Unified Delivery",
    description:
      "Design, backend APIs, frontend, and launch move together under one accountable workflow."
  }
];

const highlights: string[] = [
  "No fragmented contractor handoffs",
  "Transparent scope-based pricing",
  "End-to-end design, code & growth"
];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: Number(i) * 0.08,
      duration: 0.45
    }
  })
};

const Freelancing = () => {
  return (
    <section
      id="freelancing"
      className="relative overflow-hidden py-20 px-6 md:px-12 lg:px-16 paper-canvas-alt border-t border-[#DED6C6] dark:border-gray-800 font-editorialSans transition-colors"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 paper-grain"
      />

      {/* Subtle diagonal Yandu watermark pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-24 -rotate-12 opacity-[0.045] dark:opacity-[0.035] dark:invert [mask-image:radial-gradient(ellipse_90%_85%_at_50%_50%,#000_60%,transparent_100%)]"
        style={{
          backgroundImage: "url('/images/yandu-pattern.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "360px 220px"
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        {/* Centered Top Brand Badge & Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ amount: 0.2, once: true }}
          className="text-center mb-12"
        >
          <a
            href={YANDU_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Yandu official freelancing platform"
            className="group inline-flex flex-wrap items-center justify-center gap-3.5 px-5 sm:px-6 py-2.5 rounded-[8px] border border-[#D96B27]/80 bg-[#FAF6EC] shadow-[3px_3px_0_rgba(217,107,39,0.22)] hover:-translate-y-0.5 transition-all duration-200 mb-6"
          >
            <Image
              src="/images/yandu-logo.png"
              alt="Yandu Official Logo"
              width={327}
              height={145}
              className="h-9 sm:h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
            />
            <span
              className="h-6 w-px bg-[#D96B27]/40 hidden sm:inline-block"
              aria-hidden="true"
            />
            <span className="inline-flex items-center gap-1.5 font-editorialMono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A94E14]">
              <span className="w-2 h-2 rounded-full bg-[#E67817] animate-pulse" />
              <span>Official Freelancing Platform</span>
              <ArrowUpRight size={13} />
            </span>
          </a>

          <h2 className="font-serifDisplay text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.02em] text-[#1C3D63] dark:text-[#9BC0EB]">
            Build &amp; Scale with{" "}
            <span className="text-[#D96B27] dark:text-[#FF9E44]">Yandu</span>
          </h2>
          <div className="mt-2 flex justify-center">
            <CrayonUnderline className="w-56 h-3" />
          </div>
        </motion.div>

        {/* Platform Hero Split: Pitch + Browser Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ amount: 0.2, once: true }}
            className="lg:col-span-6 text-center lg:text-left"
          >
            <p className="font-serifDisplay italic text-lg sm:text-xl text-[#5E574D] dark:text-gray-300 mb-3">
              Founded by Vineel Dongri · Hyderabad, India
            </p>

            <p className="text-base sm:text-lg text-[#2F2D29] dark:text-gray-300 leading-[1.75]">
              <strong className="font-semibold text-[#D96B27] dark:text-[#FF9E44]">
                Yandu
              </strong>{" "}
              is my full-service freelance engineering, UI/UX design, and digital
              growth agency. We help startups and businesses ship fast, secure,
              and scalable products with one unified, pre-vetted team—instead of
              juggling disconnected freelancers.
            </p>

            <div className="mt-5 flex flex-wrap justify-center lg:justify-start gap-2.5">
              {highlights.map((item) => (
                <span
                  key={item}
                  className="crayon-chip inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#2A2927] dark:text-gray-200"
                >
                  <CheckCircle2
                    size={14}
                    className="text-[#D96B27] dark:text-[#FF9E44] shrink-0"
                  />
                  <span>{item}</span>
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap justify-center lg:justify-start gap-3.5">
              <a
                href={YANDU_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[6px] border border-[#A84D10] text-white font-semibold crayon-btn-orange hover:-translate-y-0.5 transition-all duration-200"
              >
                <Rocket size={16} />
                <span>Explore yandu.in</span>
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <SectionLink
                sectionId="contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[6px] border border-[#7D7569] dark:border-gray-600 text-[#2B2926] dark:text-gray-200 font-medium crayon-btn-paper hover:-translate-y-0.5 transition-all duration-200"
              >
                <Mail size={16} />
                <span>Start a Project</span>
              </SectionLink>
            </div>
          </motion.div>

          {/* Branded Browser Showcase of yandu.in */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            viewport={{ amount: 0.2, once: true }}
            className="lg:col-span-6"
          >
            <div className="crayon-card overflow-hidden">
              <CrayonWindowBar className="px-3.5 py-2 justify-between">
                <a
                  href={YANDU_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] border border-[#8E8475]/70 dark:border-gray-600 bg-[#FAF6EC] dark:bg-[#1B1F27] font-editorialMono text-[11px] text-[#5E574D] dark:text-gray-300 hover:text-[#D96B27] dark:hover:text-[#FF9E44] transition-colors"
                >
                  <span>https://www.yandu.in/</span>
                  <ArrowUpRight size={12} />
                </a>
              </CrayonWindowBar>

              {/* Branded Platform Strip inside Window */}
              <div className="px-4 py-2.5 bg-[#FAF6EC] border-b border-[#DED6C6] flex items-center justify-between gap-3">
                <Image
                  src="/images/yandu-logo.png"
                  alt="Yandu logo"
                  width={327}
                  height={145}
                  className="h-8 w-auto object-contain"
                />
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[#D96B27]/50 bg-[#FFF3E4] font-editorialMono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#B85214]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E67817]" />
                  Live Agency
                </span>
              </div>

              <a
                href={YANDU_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Yandu freelancing platform preview website"
                className="group block p-2.5 bg-[#EFE8D9] dark:bg-[#191D24]"
              >
                <div className="relative overflow-hidden border border-[#9E9382]/70 dark:border-gray-700 aspect-[16/10]">
                  <Image
                    src="/images/yandu.png"
                    alt="Yandu Freelance Platform Preview"
                    width={920}
                    height={575}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              </a>

              <div className="px-4 py-2.5 border-t border-[#DED6C6] dark:border-gray-700 flex items-center justify-between gap-3 text-xs text-[#5E574D] dark:text-gray-400">
                <span className="font-editorialMono truncate">
                  Web · Mobile · APIs · UI/UX · Media
                </span>
                <a
                  href={YANDU_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#D96B27] dark:text-[#FF9E44] hover:underline shrink-0"
                >
                  <span>Visit Platform</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {services.map((ser, i) => (
            <motion.div
              key={ser.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              variants={cardVariants}
              viewport={{ amount: 0.15, once: true }}
              className="group h-full flex flex-col crayon-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#D96B27] dark:hover:border-[#FF9E44]"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-10 h-10 shrink-0 rounded-[6px] border border-[#8E8475] dark:border-gray-600 bg-[#EFE8D9] dark:bg-[#232833] flex items-center justify-center text-lg">
                  {ser.icon}
                </span>
                <h3 className="font-serifDisplay font-bold text-lg text-[#1C3D63] dark:text-[#9BC0EB] leading-snug">
                  {ser.title}
                </h3>
              </div>

              <p className="text-sm text-[#2F2D29] dark:text-gray-300 leading-relaxed flex-1">
                {ser.details}
              </p>

              <div className="mt-4 pt-3 border-t border-[#DED6C6] dark:border-gray-700/80 flex flex-wrap gap-1.5">
                {ser.tags.map((tag) => (
                  <span
                    key={tag}
                    className="crayon-chip px-2 py-0.5 font-editorialMono text-[11px] font-medium text-[#5E574D] dark:text-gray-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* 3-Step Delivery Process */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ amount: 0.15, once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          {processSteps.map((item) => (
            <div
              key={item.step}
              className="crayon-card p-5 flex items-start gap-3.5"
            >
              <span className="w-9 h-9 shrink-0 rounded-[6px] border border-[#A84D10] crayon-btn-orange text-white font-editorialMono text-xs font-semibold flex items-center justify-center">
                {item.step}
              </span>
              <div>
                <h3 className="font-serifDisplay font-bold text-base text-[#1E2022] dark:text-[#F3EFE6]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#5E574D] dark:text-gray-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Bottom Yandu CTA Window */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.2, once: true }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl mx-auto"
        >
          <div className="crayon-card overflow-hidden">
            <CrayonWindowBar />

            <div className="p-6 sm:p-8 text-center">
              <div className="inline-flex items-center justify-center px-5 py-2.5 rounded-[8px] border border-[#D96B27]/60 bg-[#FAF6EC] shadow-[2px_2px_0_rgba(217,107,39,0.16)] mb-4">
                <Image
                  src="/images/yandu-logo.png"
                  alt="Yandu logo"
                  width={327}
                  height={145}
                  className="h-9 sm:h-10 w-auto object-contain"
                />
              </div>

              <h3 className="font-serifDisplay text-[#1C3D63] dark:text-[#9BC0EB] font-bold text-2xl">
                Ready to build something great together?
              </h3>

              <p className="mt-2 text-sm sm:text-base text-[#2F2D29] dark:text-gray-300 max-w-lg mx-auto">
                Discuss your requirements directly with me or launch a custom
                project scope through{" "}
                <strong className="text-[#D96B27] dark:text-[#FF9E44]">
                  Yandu
                </strong>
                .
              </p>

              <div className="flex flex-wrap justify-center items-center gap-3.5 mt-6">
                <a
                  href={YANDU_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex justify-center items-center gap-2 px-6 py-2.5 rounded-[6px] border border-[#A84D10] text-white font-semibold crayon-btn-orange hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Rocket size={16} />
                  <span>Hire via Yandu</span>
                  <ArrowUpRight size={15} />
                </a>

                <SectionLink
                  sectionId="contact"
                  className="inline-flex justify-center items-center gap-2 px-6 py-2.5 rounded-[6px] border border-[#7D7569] dark:border-gray-600 text-[#2B2926] dark:text-gray-200 font-medium crayon-btn-paper hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Mail size={16} />
                  <span>Contact Me</span>
                </SectionLink>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Freelancing;
