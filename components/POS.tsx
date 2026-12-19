"use client";

import { motion, type Variants } from "framer-motion";
import { MdOutlineWorkOutline } from "react-icons/md";

import CrayonUnderline from "@/components/CrayonUnderline";

interface Responsibility {
  title: string;
  org: string;
  period: string;
  details: string[];
}

const responsibilities: Responsibility[] = [
  {
    title: "Team Lead",
    org: "Gen AI Exchange Hackathon",
    period: "2025",
    details: [
      "Led a team in the Google Cloud Gen AI Exchange Hackathon and developed NoteGen AI, an intelligent PDF summarization and chat assistant powered by the Gemini API.",
      "Designed and built the complete system architecture, writing the backend in JavaScript (Node.js & Express) and developing the frontend using React, Bootstrap, and CSS.",
      "Guided the team through planning, development, debugging, and final prototype submission.",
      "Delivered a fully functional AI tool capable of PDF upload, summarization, chat interactions, and real-time responses.",
      "Recognized by organizers for innovation, effort, and strong technical execution throughout the hackathon.",
      "Gained hands-on experience in Generative AI integration, project leadership, and rapid prototyping within a competitive environment."
    ]
  },
  {
    title: "Team Lead",
    org: "Mind Marathon (Quiz Competition) AVN Institute of Engineering & Technology",
    period: "November - 2024",
    details: [
      "Led a team in the Mind Marathon quiz competition organized by the Department of Data Science & AI&DS.",
      "Guided the team through preparation, strategy, and on-spot problem-solving during the event.",
      "Achieved First Place, demonstrating strong leadership, teamwork, and quick analytical thinking.",
      "Recognized by the department for outstanding performance, enthusiasm, and dedication."
    ]
  }
];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: Number(i) * 0.12, duration: 0.55 }
  })
};

export default function POS() {
  return (
    <section
      id="responsibility"
      className="relative overflow-hidden py-20 paper-canvas border-t border-[#DED6C6] dark:border-gray-800 font-editorialSans transition-colors"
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
            Positions of Responsibility
          </h2>
          <div className="mt-1.5 flex justify-center">
            <CrayonUnderline className="w-48 h-3" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-7">
          {responsibilities.map((res, i) => (
            <motion.div
              key={i}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ amount: 0.15, once: true }}
              variants={cardVariants}
              className="group crayon-card overflow-hidden transition-all duration-300 hover:-translate-y-0.5"
            >
              <div className="crayon-hatch-bar px-5 py-2.5 border-b border-[#8C8376]/75 dark:border-gray-700 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <MdOutlineWorkOutline className="text-[#1C3D63] dark:text-[#9BC0EB] text-xl" />
                  <h3 className="font-serifDisplay text-lg sm:text-xl font-bold text-[#1E2022] dark:text-[#F3EFE6]">
                    {res.title}
                  </h3>
                </div>
                <span className="font-editorialMono text-xs font-medium text-[#5E574D] dark:text-gray-400">
                  {res.period}
                </span>
              </div>

              <div className="p-6">
                <p className="text-sm text-[#5E574D] dark:text-gray-400 mb-4">
                  <span className="font-semibold text-[#1C3D63] dark:text-[#9BC0EB]">
                    {res.org}
                  </span>{" "}
                  — {res.period}
                </p>
                <ul className="space-y-2 text-[14.5px] leading-relaxed text-[#2F2D29] dark:text-gray-300">
                  {res.details.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[#C67B66] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
