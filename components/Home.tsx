"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { useEffect, useRef } from "react";
import Typed from "typed.js";
import { motion } from "framer-motion";

import CrayonUnderline from "@/components/CrayonUnderline";
import CrayonWindowBar from "@/components/CrayonWindowBar";
import SectionLink from "@/components/SectionLink";
import { socialLinks } from "@/lib/socialLinks";

const Home = () => {
  const typedRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!typedRef.current) return;

    const typed = new Typed(typedRef.current, {
      strings: [
        "Fullstack Developer",
        "Android Developer",
        "Backend Developer",
        "Frontend Developer",
        "Competitive Programmer"
        // "Content Creater"
      ],
      typeSpeed: 10,
      backSpeed: 10,
      backDelay: 1000,
      loop: true
    });

    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <section
      id="home"
      className="relative overflow-hidden paper-canvas font-editorialSans transition-colors"
    >
      {/* Toned paper grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 paper-grain"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 md:px-12 py-14 md:py-20 min-h-[calc(100vh-76px)] flex items-center">
        <div className="w-full flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-14">
          {/* Left Section */}
          <motion.div
            className="w-full lg:w-1/2 text-center lg:text-left"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1>
              <span className="block font-serifDisplay italic text-2xl sm:text-3xl md:text-4xl font-semibold text-[#5E574D] dark:text-gray-300">
                Hi, I&apos;m
              </span>
              <span className="block mt-2 font-serifDisplay text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.06] tracking-[-0.02em] text-[#1C3D63] dark:text-[#9BC0EB]">
                Vineel Dongri
              </span>
            </h1>

            {/* Hand-drawn crayon accent underline */}
            <div className="mt-2 flex justify-center lg:justify-start">
              <CrayonUnderline className="w-44 sm:w-52 h-3" />
            </div>

            <p className="mt-5 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg leading-[1.7] text-[#2F2D29] dark:text-gray-300">
              I specialize in building modern, beautiful,{" "}
              <span className="font-semibold text-[#1C3D63] dark:text-[#9BC0EB] underline decoration-[#C67B66]/75 decoration-2 underline-offset-4">
                Efficient
              </span>
              ,{" "}
              <span className="font-semibold text-[#1C3D63] dark:text-[#9BC0EB] underline decoration-[#C67B66]/75 decoration-2 underline-offset-4">
                Scalable
              </span>
              , and fully responsive web and mobile applications.
              {/* and responsive web applications. */}
            </p>

            {/* Sketchbook Crayon Window Box for Typed Roles */}
            <div className="mt-6 max-w-lg mx-auto lg:mx-0 rounded-[8px] border border-[#7E766A] dark:border-gray-600 bg-[#F7F2E7] dark:bg-[#1B1F27] shadow-[3px_3px_0_rgba(74,67,57,0.12)] overflow-hidden">
              <CrayonWindowBar />

              <div className="px-4 sm:px-5 py-3.5 font-editorialMono text-base sm:text-lg text-[#2D2B28] dark:text-gray-200 min-h-[3.5rem] flex items-center justify-center lg:justify-start">
                <p>
                  I&apos;m a{" "}
                  <span
                    className="font-semibold text-[#1C3D63] dark:text-[#9BC0EB]"
                    ref={typedRef}
                  ></span>
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap justify-center lg:justify-start items-center gap-3.5">
              <SectionLink
                sectionId="projects"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[6px] border border-[#1E3A5F] font-semibold text-white crayon-btn-blue shadow-[3px_3px_0_rgba(28,61,99,0.35)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                <span>View Projects</span>
                <ArrowRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </SectionLink>

              <a
                href="/vinil_resume.pdf"
                aria-label="Download Vineel Dongri resume PDF"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[6px] border border-[#7D7569] dark:border-gray-600 font-semibold text-[#2A2724] dark:text-gray-200 crayon-btn-paper hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
                download
              >
                <Download
                  className="transition-transform duration-200 group-hover:translate-y-0.5"
                  size={18}
                />{" "}
                Download CV
              </a>
            </div>

            {/* Social Icons + Founder Button */}
            <div className="mt-6 flex flex-wrap justify-center lg:justify-start items-center gap-3">
              {socialLinks.map(({ href, label, iconClass }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Vineel Dongri on ${label}`}
                  className="w-11 h-11 rounded-[6px] border border-[#7D7569] dark:border-gray-600 flex items-center justify-center text-xl text-[#2F2D29] dark:text-gray-200 crayon-btn-paper hover:-translate-y-0.5 hover:text-[#1C3D63] dark:hover:text-[#9BC0EB] transition-all duration-200"
                >
                  <i className={iconClass}></i>
                </a>
              ))}

              <span
                aria-hidden="true"
                className="hidden sm:block h-6 w-px bg-[#CFC6B6] dark:bg-gray-700 mx-1"
              />

              <a
                href="https://www.yandu.in/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Yandu — founded by Vineel Dongri"
                className="group inline-flex items-center gap-2 h-11 px-4 rounded-[6px] border border-[#C6BEB0] dark:border-gray-600 bg-[#EFE8D9]/90 dark:bg-[#20242C] text-sm font-medium text-[#2A2724] dark:text-gray-200 shadow-[2px_2px_0_rgba(74,67,57,0.1)] hover:border-[#8D8476] dark:hover:border-gray-500 hover:-translate-y-0.5 transition-all duration-200"
              >
                <span aria-hidden="true">🚀</span>
                <span>Founder @ yandu.in</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              {/* <a href="#" className="hover:text-blue-600"><i className='bx bxl-facebook'></i></a>
              <a href="#" className="hover:text-pink-500"><i className='bx bxl-instagram'></i></a>
              <a href="#" className="hover:text-red-600"><i className='bx bxl-youtube'></i></a> */}
            </div>
          </motion.div>

          {/* Right Section (Framed Crayon Artwork) */}
          <motion.div
            className="w-full lg:w-1/2 flex justify-center"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="w-full max-w-[460px] p-2.5 sm:p-3 bg-[#E3D9C7] dark:bg-[#232730] border border-[#8E8475] dark:border-gray-700 rounded-[4px] crayon-sketch-frame">
              <div className="p-1.5 bg-[#EFE8D9] dark:bg-[#191D24] border border-[#ABA08E] dark:border-gray-600">
                <Image
                  src="/images/home-vinil-crayon2.jpg"
                  alt="Vineel Dongri (Vinil Dongri) — Full Stack Web and Android Developer from Hyderabad"
                  width={900}
                  height={900}
                  priority
                  className="w-full h-auto aspect-square object-cover block border border-[#9E9382]/60 dark:border-gray-700"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Home;
