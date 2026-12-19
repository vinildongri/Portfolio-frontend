"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import CrayonUnderline from "@/components/CrayonUnderline";
import CrayonWindowBar from "@/components/CrayonWindowBar";

const About = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-20 px-6 md:px-16 paper-canvas-alt border-t border-[#DED6C6] dark:border-gray-800 font-editorialSans transition-colors"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 paper-grain"
      />

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Left Section - Image */}
        <motion.div
          className="w-full md:w-5/12 flex justify-center"
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ amount: 0.2, once: true }}
        >
          <div className="relative group -rotate-1 hover:rotate-0 transition-transform duration-300">
            {/* Washi tape corners */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 left-6 z-20 w-16 h-6 -rotate-12 bg-[#E6C78A]/80 dark:bg-[#B8985B]/60 border border-[#BFA065]/70 shadow-sm backdrop-blur-[1px]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 right-6 z-20 w-16 h-6 rotate-12 bg-[#E6C78A]/80 dark:bg-[#B8985B]/60 border border-[#BFA065]/70 shadow-sm backdrop-blur-[1px]"
            />

            <div className="p-2.5 sm:p-3 bg-[#E3D9C7] dark:bg-[#232730] border border-[#8E8475] dark:border-gray-700 rounded-[4px] shadow-[6px_6px_0_rgba(74,67,57,0.14)] dark:shadow-[6px_6px_0_rgba(0,0,0,0.4)]">
              <div className="p-1.5 bg-[#EFE8D9] dark:bg-[#191D24] border border-[#ABA08E] dark:border-gray-600">
                <Image
                  src="/images/about-crayon-illustration.jpg"
                  alt="Vineel Dongri (Vinil Dongri) — Full Stack and Android Developer from Hyderabad, founder of Yandu"
                  width={420}
                  height={420}
                  className="w-72 h-72 sm:w-80 sm:h-80 md:w-[340px] md:h-[340px] lg:w-[380px] lg:h-[380px] object-cover block border border-[#9E9382]/60 dark:border-gray-700"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Section - Content */}
        <motion.div
          className="w-full md:w-7/12 text-center md:text-left"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ amount: 0.2, once: true }}
        >
          <h2 className="font-serifDisplay text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1E2022] dark:text-[#F3EFE6]">
            About{" "}
            <span className="text-[#1C3D63] dark:text-[#9BC0EB]">Me</span>
          </h2>

          <div className="mt-1.5 mb-5 flex justify-center md:justify-start">
            <CrayonUnderline className="w-32 h-3" />
          </div>

          <h3 className="font-serifDisplay italic text-xl md:text-2xl font-semibold text-[#5E574D] dark:text-gray-300 mb-4">
            Fullstack &amp; Android Developer
          </h3>

          <div className="crayon-card overflow-hidden">
            <CrayonWindowBar />
            <div className="p-6 sm:p-7">
              <p className="text-[#2F2D29] dark:text-gray-300 leading-[1.8] text-[15.5px] sm:text-base">
                I&apos;m an innovative software developer, specializing in
                scalable and user-friendly web applications and Android apps. I
                focus on delivering premium features aligned with client and user
                needs. My commitment to excellence is seen in meticulous code
                reviews, rigorous testing, and thorough debugging, ensuring
                top-tier performance and reliability. With an unwavering passion
                for web development, I&apos;m self-motivated to expand my skills,
                upholding the company&apos;s mission through exceptional work. I
                thrive on crafting cutting-edge solutions that contribute to the
                organization&apos;s success and growth. Based in Hyderabad,
                Telangana, I study at AVN Institute of Engineering &amp;
                Technology and founded{" "}
                <a
                  href="https://www.yandu.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#1C3D63] dark:text-[#9BC0EB] underline decoration-[#C67B66]/70 decoration-2 underline-offset-4 hover:text-[#D96B27] dark:hover:text-[#FF9E44] transition-colors"
                >
                  Yandu
                </a>
                , a freelance web and mobile development platform helping
                businesses turn ideas into scalable products.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
