"use client";

import type { ReactNode } from "react";
import { motion, type Variants } from "framer-motion";
import {
  FaCode,
  FaTools,
  FaServer,
  FaDatabase,
  FaAndroid
} from "react-icons/fa";

import CrayonUnderline from "@/components/CrayonUnderline";

interface SkillCategory {
  icon: ReactNode;
  title: string;
  skills: string[];
}

const skillsData: SkillCategory[] = [
  {
    icon: <FaCode className="text-[#3A72AE] dark:text-[#9BC0EB] text-xl" />,
    title: "Programming Languages",
    skills: ["C++", "JavaScript", "C", "Java (Novice)", "Python (Novice)"]
  },
  {
    icon: <FaTools className="text-[#528962] dark:text-emerald-400 text-xl" />,
    title: "Core Skills",
    skills: ["DSA", "OOPs", "DBMS", "Operating Systems", "Computer Networks"]
  },
  {
    icon: <FaServer className="text-[#7A5980] dark:text-purple-300 text-xl" />,
    title: "Web Development",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "Bootstrap",
      "Node.js",
      "Express.js",
      "React.js",
      "Next.js",
      "Redux",
      // "Ruby on Rails",
      "WebSockets",
      "AWS",
      // "Redis",
      // "Message Queues",
      // "Kafka",
      // "WebRTC",
      // "Graphql",
      // "Prisma",
      "Git",
      "GitHub",
      "RESTful API",
      // "Springboot",
      "MERN",
      "Docker"
    ]
  },
  {
    icon: <FaAndroid className="text-[#C67B66] dark:text-rose-300 text-xl" />,
    title: "App Development",
    skills: ["Kotlin", "Jetpack Compose", "Java (Novice)"]
  },
  {
    icon: <FaDatabase className="text-[#B87D3B] dark:text-amber-300 text-xl" />,
    title: "Databases & Tools",
    skills: [
      "MongoDB",
      // "MySQL",
      "PostgreSQL"
    ]
  }
];

const containerVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.04, delayChildren: 0.06 * Number(i) }
  })
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 }
};

export default function Skills() {
  return (
    <section
      id="skills"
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
            Skills
          </h2>
          <div className="mt-1.5 flex justify-center">
            <CrayonUnderline className="w-24 h-3" />
          </div>
        </motion.div>

        <div className="space-y-8">
          {skillsData.map((category, idx) => (
            <motion.div
              key={idx}
              initial="hidden"
              whileInView="visible"
              variants={containerVariants}
              custom={idx}
              viewport={{ amount: 0.15, once: true }}
              className="crayon-card p-6 sm:p-7"
            >
              <div className="flex items-center gap-3 mb-5 pb-3 border-b border-[#DED6C6] dark:border-gray-700/80">
                <span className="w-9 h-9 rounded-[6px] border border-[#8E8475] dark:border-gray-600 bg-[#EFE8D9] dark:bg-[#232833] flex items-center justify-center">
                  {category.icon}
                </span>
                <h3 className="font-serifDisplay text-xl sm:text-2xl font-semibold text-[#1E2022] dark:text-[#F3EFE6]">
                  {category.title}
                </h3>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
                {category.skills.map((skill, i) => (
                  <motion.div
                    key={i}
                    variants={itemVariants}
                    className="crayon-chip px-3 py-2.5 text-center font-editorialMono text-[13px] font-medium text-[#2A2927] dark:text-gray-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1C3D63] dark:hover:border-[#9BC0EB]"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
