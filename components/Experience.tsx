"use client";

import { motion, type Variants } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";

import CrayonUnderline from "@/components/CrayonUnderline";

interface ExperienceProject {
  name: string;
  points: string[];
  tech: string[];
}

interface ExperienceEntry {
  company: string;
  role: string;
  location: string;
  duration: string;
  projects: ExperienceProject[];
}

const experienceData: ExperienceEntry[] = [
  {
    company: "Datanova",
    role: "Senior Full Stack Developer",
    location: "Ahmedabad",
    duration: "March 2025 - Present",
    projects: [
      {
        name: "Mentra",
        points: [
          "Developed and optimized features for mentra.com.",
          "Enabled seamless collaboration between recruiters and job seekers."
        ],
        tech: ["GraphQL", "Prisma", "Stytch", "PostgreSQL"]
      }
    ]
  },
  {
    company: "Jithvar Consultancy Services",
    role: "SDE - I",
    location: "Lucknow",
    duration: "March 2024 - March 2025",
    projects: [
      {
        name: "WABAIS (Whatsapp Business Integration)",
        points: [
          "Built frontend and backend for WhatsApp Business platform.",
          "Implemented bulk contact management, scheduled messages, and real-time messaging.",
          "Enabled templates CRUD, canned replies, images/videos/docs support.",
          "Built subscription plans, invoicing, and multi-level authentication.",
          "Integrated Razorpay gateway and visual analytics using charts.",
          "System supports 0.5M+ messages/day.",
          "Resulted in 2x revenue growth and 100+ active clients."
        ],
        tech: [
          "React.js",
          "Redux",
          "Node.js",
          "Express.js",
          "MongoDB",
          "WebSockets",
          "AWS-S3",
          "Redis",
          "Message Queues",
          "Javascript"
        ]
      },
      {
        name: "Raftaar News",
        points: [
          "Developed full-stack news portal (Raftaar.in).",
          "Implemented infinite scroll, lazy loading, caching, and AMP stories.",
          "Enabled social embeds (YouTube, Twitter, Instagram) and Excel export.",
          "Built drag & drop UI and auto-share to social platforms.",
          "Integrated Google/MGID Ads boosting revenue by 70%.",
          "Implemented SEO metadata, SSR, and sitemaps for 90% visibility boost.",
          "Portal handles 40k daily traffic and 0.5M search impressions.",
          "Resulted in 2x company revenue and 60% increase in user traffic."
        ],
        tech: ["Next.js", "Node.js", "MongoDB", "Redis", "AWS-S3", "TypeScript"]
      }
    ]
  },
  {
    company: "Cogoport",
    role: "SDE - I",
    location: "Mumbai",
    duration: "July 2023 - Dec 2023",
    projects: [
      {
        name: "Freight Systems",
        points: [
          "Built RFQ (Request for Quotation), Contracts, and Shipment Planner.",
          "Implemented FCL Local Freight as standalone module.",
          "Created recommendation system for predicting booking data.",
          "Built automated email flow for eSign based on subscription plans.",
          "Led to 10% increase in engagement and revenue."
        ],
        tech: ["React", "Ruby on Rails", "PostgreSQL"]
      }
    ]
  }
];

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden py-20 paper-canvas-alt border-t border-[#DED6C6] dark:border-gray-800 font-editorialSans transition-colors"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 paper-grain"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false }}
          className="text-center mb-12"
        >
          <h2 className="font-serifDisplay text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1C3D63] dark:text-[#9BC0EB]">
            Work Experience
          </h2>
          <div className="mt-1.5 flex justify-center">
            <CrayonUnderline className="w-44 h-3" />
          </div>
        </motion.div>

        <div className="space-y-10">
          {experienceData.map((exp, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className="crayon-card p-6 sm:p-7 transition-all"
            >
              <div className="flex items-center gap-3 mb-2">
                <FaBriefcase className="text-[#1C3D63] dark:text-[#9BC0EB] text-xl" />
                <h3 className="font-serifDisplay text-2xl font-semibold text-[#1E2022] dark:text-[#F3EFE6]">
                  {exp.company} —{" "}
                  <span className="text-lg font-normal text-[#5E574D] dark:text-gray-300">
                    {exp.role}
                  </span>
                </h3>
              </div>
              <p className="font-editorialMono text-xs text-[#6E675C] dark:text-gray-400 mb-5">
                {exp.location} | {exp.duration}
              </p>

              <div className="space-y-6">
                {exp.projects.map((project, i) => (
                  <div
                    key={i}
                    className="border-l-4 border-[#C67B66] pl-4"
                  >
                    <h4 className="font-serifDisplay text-xl font-semibold text-[#1C3D63] dark:text-[#9BC0EB]">
                      {project.name}
                    </h4>
                    <ul className="list-disc list-inside text-[#2F2D29] dark:text-gray-300 mt-2 space-y-1">
                      {project.points.map((point, pIdx) => (
                        <li key={pIdx}>{point}</li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {project.tech.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="crayon-chip px-3 py-1 font-editorialMono text-xs font-medium text-[#1C3D63] dark:text-[#9BC0EB]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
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
