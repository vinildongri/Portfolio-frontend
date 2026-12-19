"use client";

import type { ReactNode } from "react";
import { motion, type Variants } from "framer-motion";
import { FaTrophy, FaMusic } from "react-icons/fa";

import CrayonUnderline from "@/components/CrayonUnderline";

interface Activity {
  category: string;
  items: string[];
  icon: ReactNode;
}

const activities: Activity[] = [
  {
    category: "Sports",
    items: ["Cricket", "Badminton", "Basketball", "Athletics", "Kho Kho"],
    icon: <FaTrophy className="text-[#528962] dark:text-emerald-400 text-xl" />
  },
  {
    category: "Musical Instruments",
    items: ["Piano", "Guitar"],
    // videoUrl: "/GuitarVideo.mp4",
    icon: <FaMusic className="text-[#3A72AE] dark:text-[#9BC0EB] text-xl" />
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

export default function ExtraCurricularActivities() {
  return (
    <section
      id="activities"
      className="relative overflow-hidden py-20 paper-canvas border-t border-[#DED6C6] dark:border-gray-800 font-editorialSans transition-colors"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 paper-grain"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ amount: 0.2, once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serifDisplay text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1C3D63] dark:text-[#9BC0EB]">
            Extra Curricular Activities
          </h2>
          <div className="mt-1.5 flex justify-center">
            <CrayonUnderline className="w-48 h-3" />
          </div>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {activities.map((activity, i) => (
            <motion.div
              key={i}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ amount: 0.15, once: true }}
              variants={cardVariants}
              className="crayon-card p-6 sm:p-7 h-full flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-5 pb-3 border-b border-[#DED6C6] dark:border-gray-700/80">
                <span className="w-9 h-9 rounded-[6px] border border-[#8E8475] dark:border-gray-600 bg-[#EFE8D9] dark:bg-[#232833] flex items-center justify-center">
                  {activity.icon}
                </span>
                <h3 className="font-serifDisplay text-xl font-semibold text-[#1E2022] dark:text-[#F3EFE6]">
                  {activity.category}
                </h3>
              </div>

              {/* Items */}
              <div className="flex flex-wrap gap-3.5">
                {activity.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="crayon-chip px-5 py-3 flex-1 min-w-[130px] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1C3D63] dark:hover:border-[#9BC0EB]"
                  >
                    <p className="font-editorialMono text-sm font-medium text-[#2A2927] dark:text-gray-200">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
