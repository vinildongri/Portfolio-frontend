import Image from "next/image";
import { FaExternalLinkAlt } from "react-icons/fa";

import CrayonUnderline from "@/components/CrayonUnderline";
import CrayonWindowBar from "@/components/CrayonWindowBar";
import RevealOnScroll from "@/components/RevealOnScroll";

interface PortfolioItem {
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  link: string;
}

const portfolioItems: PortfolioItem[] = [
  {
    title: "NoteGen AI",
    description:
      "NoteGen AI is an advanced chatbot that summarizes PDFs, answers questions, writes stories & jokes, and offers natural conversations — all in one simple, powerful tool",
    imageUrl: "/images/noteGen.jpeg",
    imageAlt: "NoteGen AI — PDF summarizer and AI chatbot built by Vineel Dongri",
    link: "https://note-gen-frontend.vercel.app/"
  },
  {
    title: "CodeVector",
    description:
      "A scalable full-stack application for managing 200,000+ products with optimized APIs, caching, search, and database performance.",
    imageUrl: "/images/codeVector.jpeg",
    imageAlt: "CodeVector — scalable full-stack product management app by Vineel Dongri",
    link: "https://codevector-product-frontend.vercel.app/"
  },
  {
    title: "Smart Attendance System",
    description: "Smart Attendance - AI Powered Attendance Tool",
    imageUrl: "/images/smartAttendance.jpeg",
    imageAlt: "Smart Attendance System — AI-powered attendance tool by Vineel Dongri",
    link: "https://smart-attendance-frontend-kappa.vercel.app/"
  },
  {
    title: "Yandu",
    description:
      "Yandu is a technology company that delivers innovative web, mobile, AI, and digital solutions, helping businesses transform ideas into scalable, high-performance products.",
    imageUrl: "/images/yandu.png",
    imageAlt: "Yandu — freelance web, mobile, AI, and digital solutions platform founded by Vineel Dongri",
    link: "https://www.yandu.in/"
  },
  {
    title: "Accredian",
    description:
      "Developed a premium, responsive organization portfolio website showcasing services and achievements with a Contact Us feature and optimized performance.",
    imageUrl: "/images/accerdian.jpeg",
    imageAlt: "Accredian — responsive organization portfolio website by Vineel Dongri",
    link: "https://accredian-en98sgtv3-vinil-dongris-projects.vercel.app/"
  },
  {
    title: "Tic Tac Toe",
    description: "Online Tic Tac Toe. Play with computer",
    imageUrl: "/images/tic-tac-toe-cover.jpeg",
    imageAlt: "Online Tic Tac Toe web game built by Vineel Dongri",
    link: "https://tic-tac-toe-three-ashen-57.vercel.app/"
  }
];

const Portfolio = () => {
  return (
    <section
      id="projects"
      className="relative overflow-hidden py-20 px-6 md:px-16 paper-canvas-alt border-t border-[#DED6C6] dark:border-gray-800 font-editorialSans transition-colors"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 paper-grain"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <RevealOnScroll y={24}>
          <div className="text-center mb-12">
            <h2 className="font-serifDisplay text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1E2022] dark:text-[#F3EFE6]">
              Self{" "}
              <span className="text-[#1C3D63] dark:text-[#9BC0EB]">
                Projects
              </span>
            </h2>
            <div className="mt-1.5 flex justify-center">
              <CrayonUnderline className="w-36 h-3" />
            </div>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <RevealOnScroll key={index} delay={index * 0.06}>
              <article className="group h-full crayon-card overflow-hidden flex flex-col transition-transform duration-300 hover:-translate-y-1">
                <CrayonWindowBar className="px-3 py-2" />

                <div className="p-2.5 bg-[#EFE8D9] dark:bg-[#191D24] border-b border-[#DED6C6] dark:border-gray-700">
                  <div className="relative overflow-hidden border border-[#9E9382]/70 dark:border-gray-700 aspect-[16/10]">
                    <Image
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      width={600}
                      height={375}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serifDisplay text-xl font-bold text-[#1C3D63] dark:text-[#9BC0EB]">
                      {item.title}
                    </h3>
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${item.title}`}
                      className="w-8 h-8 shrink-0 rounded-[6px] border border-[#7D7569] dark:border-gray-600 crayon-btn-paper text-[#1C3D63] dark:text-[#9BC0EB] flex items-center justify-center hover:-translate-y-0.5 transition-all"
                    >
                      <FaExternalLinkAlt size={12} />
                    </a>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#2F2D29] dark:text-gray-300 flex-1">
                    {item.description}
                  </p>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
