import type { ReactNode } from "react";
import { FaCode, FaPaintBrush, FaPencilAlt } from "react-icons/fa";

import CrayonUnderline from "@/components/CrayonUnderline";
import RevealOnScroll from "@/components/RevealOnScroll";

interface ServiceItem {
  icon: ReactNode;
  title: string;
  description: string;
}

const services: ServiceItem[] = [
  {
    icon: <FaCode className="text-3xl text-[#1C3D63] dark:text-[#9BC0EB]" />,
    title: "Web Development",
    description:
      "I have created a Website called MGV ARTWORKS to sell my artworks."
  },
  {
    icon: (
      <FaPaintBrush className="text-3xl text-[#C67B66] dark:text-rose-300" />
    ),
    title: "Graphic Design",
    description:
      "I have designed many Logos. Both for personal websites and for clients."
  },
  {
    icon: (
      <FaPencilAlt className="text-3xl text-[#528962] dark:text-emerald-400" />
    ),
    title: "Sketching",
    description: "I do pencil portrait sketching, oil-pastel artworks, etc."
  }
];

const Services = () => {
  return (
    <section
      id="services"
      className="relative overflow-hidden py-20 px-6 md:px-16 paper-canvas border-t border-[#DED6C6] dark:border-gray-800 font-editorialSans transition-colors"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 paper-grain"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <RevealOnScroll>
          <div className="text-center mb-12">
            <h2 className="font-serifDisplay text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1E2022] dark:text-[#F3EFE6]">
              Our{" "}
              <span className="text-[#1C3D63] dark:text-[#9BC0EB]">
                Services
              </span>
            </h2>
            <div className="mt-1.5 flex justify-center">
              <CrayonUnderline className="w-36 h-3" />
            </div>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <RevealOnScroll key={index} delay={index * 0.1}>
              <div className="crayon-card flex flex-col items-center text-center p-7 transition-transform duration-200 hover:-translate-y-1">
                <div className="mb-4 w-14 h-14 rounded-[6px] border border-[#8E8475] dark:border-gray-600 bg-[#EFE8D9] dark:bg-[#232833] flex items-center justify-center">
                  {service.icon}
                </div>
                <h3 className="font-serifDisplay text-xl font-semibold text-[#1E2022] dark:text-[#F3EFE6] mb-3">
                  {service.title}
                </h3>
                <p className="text-[#2F2D29] dark:text-gray-300 mb-4 leading-relaxed">
                  {service.description}
                </p>
                <a
                  href="#"
                  className="text-[#1C3D63] dark:text-[#9BC0EB] hover:underline font-semibold"
                >
                  Read More
                </a>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
