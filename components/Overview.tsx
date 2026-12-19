"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Compass,
  Layers,
  Sparkles,
  UserCheck
} from "lucide-react";

import CrayonUnderline from "@/components/CrayonUnderline";
import CrayonWindowBar from "@/components/CrayonWindowBar";

interface BuildArea {
  label: string;
  description: string;
}

interface SelectedWorkItem {
  number: string;
  title: string;
  description: string;
  href?: string;
}

interface SnapshotRow {
  label: string;
  value: string;
  href?: string;
}

const SHORT_INTRO =
  "Vineel Dongri (Vinil Dongri) is a Full Stack Web and Android Developer based in Hyderabad, Telangana, and the founder of Yandu (yandu.in). He designs, builds, and ships end-to-end digital products—from fast web platforms and scalable backend APIs to native Android apps—turning ideas into production-ready software.";

const buildAreas: BuildArea[] = [
  {
    label: "Full-Stack Web Applications",
    description:
      "Next.js, React, TypeScript, Node.js, Express, MongoDB, PostgreSQL, and Redis."
  },
  {
    label: "Native Android Development",
    description: "Kotlin and Jetpack Compose."
  },
  {
    label: "AI & Automation Systems",
    description:
      "Document summarization, computer vision, and local edge-compute workflows."
  }
];

const selectedWork: SelectedWorkItem[] = [
  {
    number: "01",
    title: "NoteGen AI",
    description:
      "Cross-platform AI document summarization and chat app (MERN + Kotlin/Jetpack Compose).",
    href: "https://note-gen-frontend.vercel.app/"
  },
  {
    number: "02",
    title: "CodeVector",
    description:
      "High-scale product management platform handling 200,000+ records with Redis caching and API rate limiting.",
    href: "https://codevector-product-frontend.vercel.app/"
  },
  {
    number: "03",
    title: "Smart Attendance System",
    description:
      "Automated facial-recognition attendance pipeline combining Node.js/MongoDB with a Dockerized Python/OpenCV microservice.",
    href: "https://smart-attendance-frontend-kappa.vercel.app/"
  },
  {
    number: "04",
    title: "Yandu (yandu.in)",
    description:
      "Full-stack freelancing marketplace and digital agency connecting clients with web, mobile, and media talent.",
    href: "https://www.yandu.in/"
  }
];

const snapshotRows: SnapshotRow[] = [
  { label: "Name", value: "Vineel Dongri (Vinil Dongri)" },
  {
    label: "Role",
    value: "Full Stack Web & Android Developer | Founder of Yandu"
  },
  { label: "Location", value: "Hyderabad, Telangana, India" },
  {
    label: "Education",
    value: "B.Tech CSE, AVN Institute of Engineering & Technology (2023–2027)"
  },
  {
    label: "Core Focus",
    value: "Next.js, MERN Stack, TypeScript, PostgreSQL, Kotlin (Jetpack Compose)"
  },
  {
    label: "Venture",
    value: "yandu.in",
    href: "https://www.yandu.in/"
  },
  {
    label: "GitHub",
    value: "github.com/vinildongri",
    href: "https://github.com/vinildongri"
  }
];

const Overview = () => {
  return (
    <section
      id="overview"
      className="relative overflow-hidden py-20 px-6 md:px-12 lg:px-16 paper-canvas border-t border-[#DED6C6] dark:border-gray-800 font-editorialSans transition-colors"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 paper-grain"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Heading + Short Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ amount: 0.2, once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serifDisplay text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1E2022] dark:text-[#F3EFE6]">
            Overview
          </h2>
          <div className="mt-1.5 mb-5 flex justify-center">
            <CrayonUnderline className="w-32 h-3" />
          </div>
          <p className="max-w-3xl mx-auto text-[15.5px] sm:text-base leading-[1.8] text-[#2F2D29] dark:text-gray-300">
            {SHORT_INTRO}
          </p>
        </motion.div>

        {/* Main Company-Style Overview Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Detailed Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* Who I Am */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ amount: 0.15, once: true }}
              className="crayon-card p-6 sm:p-7"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-9 h-9 shrink-0 rounded-[6px] border border-[#8E8475] dark:border-gray-600 bg-[#EFE8D9] dark:bg-[#232833] flex items-center justify-center text-[#1C3D63] dark:text-[#9BC0EB]">
                  <UserCheck size={18} />
                </span>
                <h3 className="font-serifDisplay text-xl font-bold text-[#1C3D63] dark:text-[#9BC0EB]">
                  Who I Am
                </h3>
              </div>
              <p className="text-sm sm:text-[15px] leading-[1.75] text-[#2F2D29] dark:text-gray-300">
                Computer Science &amp; Engineering student at AVN Institute of
                Engineering &amp; Technology (AVNIET) in Hyderabad, Telangana
                (Class of 2027), and founder of Yandu, a freelancing marketplace
                and digital agency helping businesses and startups ship reliable
                software.
              </p>
            </motion.div>

            {/* What I Build */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              viewport={{ amount: 0.15, once: true }}
              className="crayon-card p-6 sm:p-7"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-9 h-9 shrink-0 rounded-[6px] border border-[#8E8475] dark:border-gray-600 bg-[#EFE8D9] dark:bg-[#232833] flex items-center justify-center text-[#528962] dark:text-emerald-400">
                  <Layers size={18} />
                </span>
                <h3 className="font-serifDisplay text-xl font-bold text-[#1C3D63] dark:text-[#9BC0EB]">
                  What I Build
                </h3>
              </div>
              <ul className="space-y-3 text-sm sm:text-[15px] leading-relaxed text-[#2F2D29] dark:text-gray-300">
                {buildAreas.map((area) => (
                  <li key={area.label} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#C67B66] shrink-0"
                    />
                    <span>
                      <strong className="font-semibold text-[#1E2022] dark:text-[#F3EFE6]">
                        {area.label}:
                      </strong>{" "}
                      {area.description}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Selected Work */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              viewport={{ amount: 0.15, once: true }}
              className="crayon-card overflow-hidden"
            >
              <CrayonWindowBar />

              <div className="p-6 sm:p-7">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-9 h-9 shrink-0 rounded-[6px] border border-[#8E8475] dark:border-gray-600 bg-[#EFE8D9] dark:bg-[#232833] flex items-center justify-center text-[#D96B27] dark:text-[#FF9E44]">
                    <Sparkles size={18} />
                  </span>
                  <h3 className="font-serifDisplay text-xl font-bold text-[#1C3D63] dark:text-[#9BC0EB]">
                    Selected Work
                  </h3>
                </div>

                <ol className="divide-y divide-[#DED6C6] dark:divide-gray-700/80">
                  {selectedWork.map((work) => (
                    <li
                      key={work.number}
                      className="py-3.5 first:pt-1 last:pb-1 flex items-start gap-3.5"
                    >
                      <span className="mt-0.5 w-7 h-7 shrink-0 rounded-[5px] border border-[#244E7A] crayon-btn-blue text-white font-editorialMono text-[11px] font-semibold flex items-center justify-center">
                        {work.number}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          {work.href ? (
                            <a
                              href={work.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-serifDisplay font-bold text-base text-[#1C3D63] dark:text-[#9BC0EB] hover:text-[#D96B27] dark:hover:text-[#FF9E44] transition-colors"
                            >
                              <span>{work.title}</span>
                              <ArrowUpRight size={14} />
                            </a>
                          ) : (
                            <span className="font-serifDisplay font-bold text-base text-[#1C3D63] dark:text-[#9BC0EB]">
                              {work.title}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-[#2F2D29] dark:text-gray-300">
                          {work.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </motion.div>

            {/* Mission & Approach */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ amount: 0.15, once: true }}
              className="crayon-card p-6 sm:p-7 border-l-4 border-l-[#D96B27] dark:border-l-[#FF9E44]"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-9 h-9 shrink-0 rounded-[6px] border border-[#8E8475] dark:border-gray-600 bg-[#EFE8D9] dark:bg-[#232833] flex items-center justify-center text-[#D96B27] dark:text-[#FF9E44]">
                  <Compass size={18} />
                </span>
                <h3 className="font-serifDisplay text-xl font-bold text-[#1C3D63] dark:text-[#9BC0EB]">
                  Mission &amp; Approach
                </h3>
              </div>
              <p className="text-sm sm:text-[15px] leading-[1.75] text-[#2F2D29] dark:text-gray-300">
                Focus on clean code, fast and secure systems, and shipping real
                software (including placing as a Top 10 Finalist at AMD Slingshot
                2026 in Hyderabad).
              </p>
            </motion.div>
          </div>

          {/* Right Column: Quick Snapshot Card */}
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            viewport={{ amount: 0.15, once: true }}
            className="lg:col-span-4 lg:sticky lg:top-24"
          >
            <div className="crayon-card overflow-hidden">
              <CrayonWindowBar className="px-4 py-2.5">
                <span className="ml-2 font-editorialMono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5E574D] dark:text-gray-400">
                  Quick Snapshot
                </span>
              </CrayonWindowBar>

              <dl className="divide-y divide-[#DED6C6] dark:divide-gray-700/80 px-5 py-2">
                {snapshotRows.map((row) => (
                  <div key={row.label} className="py-3.5">
                    <dt className="font-editorialMono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#7B7367] dark:text-gray-400">
                      {row.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium leading-snug text-[#1E2022] dark:text-[#F3EFE6]">
                      {row.href ? (
                        <a
                          href={row.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#1C3D63] dark:text-[#9BC0EB] hover:text-[#D96B27] dark:hover:text-[#FF9E44] transition-colors"
                        >
                          <span>{row.value}</span>
                          <ArrowUpRight size={13} />
                        </a>
                      ) : (
                        row.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
};

export default Overview;
