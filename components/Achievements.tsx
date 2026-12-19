"use client";

import { motion, type Variants } from "framer-motion";
import { FaAward, FaExternalLinkAlt } from "react-icons/fa";

import CrayonUnderline from "@/components/CrayonUnderline";

interface Achievement {
  title: string;
  detail?: string;
  highlight: string;
  link: string;
}

const achievements: Achievement[] = [
  {
    title: "Mind Marathon",
    detail: "Secured First Place",
    highlight: "Led the team to victory",
    link: "/images/mindMarathon.png"
  },
  // {
  //   title: "LeetCode",
  //   detail: "Rating: 2046",
  //   highlight: "Best Global Rank: 221",
  //   link: "https://leetcode.com/u/DongriVinil/"
  // },
  {
    title: "GeeksforGeeks",
    detail: "Rating: 506",
    highlight: "Institute Rank: 2",
    link: "https://www.geeksforgeeks.org/profile/dongrivinil?from=explore&tab=activity"
  },
  {
    title: "Gen AI Exchange Hackathon 2025 by Google",
    // detail: "",
    highlight: "Powered by: Hack2skill, Issued on: Jan 14, 2026",
    link: "https://certificate.hack2skill.com/user/genaidemystifyinglegaldocuments/2025H2S08GH-P802289"
  },
  {
    title: "AMD Slingshot Hackathon 2026",
    // detail: "",
    highlight: "Powered by: Hack2skill, Issued on: Jul 15, 2026",
    link: "https://certificate.hack2skill.com/claim/6401467046b32babe1d19402cafd2e4022a1b649296f1b736c7ff11617392b08"
  }
  // {
  //   title: "SkillsBuild-Customer Engagement",
  //   detail: "",
  //   // detail: "Communication and Personality Dynamics",
  //   highlight: "Issued by: IBM SkillsBuild, Issued on: Mar 27, 2025",
  //   link: "/IBMDesign.pdf"
  // },
];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: Number(i) * 0.08,
      duration: 0.5
    }
  })
};

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="relative overflow-hidden py-20 paper-canvas-alt border-t border-[#DED6C6] dark:border-gray-800 font-editorialSans transition-colors"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 paper-grain"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ amount: 0.2, once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serifDisplay text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1C3D63] dark:text-[#9BC0EB]">
            Achievements
          </h2>
          <div className="mt-1.5 flex justify-center">
            <CrayonUnderline className="w-36 h-3" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((ach, i) => (
            <a
              key={i}
              href={ach.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View achievement: ${ach.title}`}
              className="block h-full"
            >
              <motion.div
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ amount: 0.15, once: true }}
                variants={cardVariants}
                className="group h-full crayon-card p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-[#1C3D63] dark:hover:border-[#9BC0EB] cursor-pointer"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-start gap-3">
                    <span className="w-9 h-9 shrink-0 rounded-[6px] border border-[#8E8475] dark:border-gray-600 bg-[#EFE8D9] dark:bg-[#232833] flex items-center justify-center">
                      <FaAward className="text-[#C88A2E] dark:text-amber-400 text-lg" />
                    </span>
                    <h3 className="font-serifDisplay text-lg sm:text-xl font-semibold text-[#1E2022] dark:text-[#F3EFE6] leading-snug">
                      {ach.title}
                    </h3>
                  </div>

                  <FaExternalLinkAlt
                    size={12}
                    className="mt-1.5 shrink-0 text-[#7B7367] group-hover:text-[#1C3D63] dark:group-hover:text-[#9BC0EB] transition-colors"
                  />
                </div>

                <div>
                  {ach.detail && (
                    <p className="text-sm text-[#2F2D29] dark:text-gray-300 mb-1.5">
                      {ach.detail}
                    </p>
                  )}
                  <p className="font-editorialMono text-xs text-[#1C3D63] dark:text-[#9BC0EB] font-medium">
                    {ach.highlight}
                  </p>
                </div>
              </motion.div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
