import SectionLink from "@/components/SectionLink";
import { socialLinks } from "@/lib/socialLinks";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden paper-canvas border-t border-[#DED6C6] dark:border-gray-800 text-[#2F2D29] dark:text-gray-200 py-6 px-6 font-editorialSans transition-colors">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 paper-grain"
      />

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        {/* Footer Text */}
        <div className="footer-text text-center sm:text-left font-serifDisplay italic text-sm sm:text-base text-[#5E574D] dark:text-gray-300">
          <p>&copy; 2026 by Dongri Vinil | All Rights Reserved</p>
        </div>

        {/* Social Links + Scroll to Top */}
        <div className="flex items-center gap-2.5">
          {socialLinks.map(({ href, label, iconClass }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Vineel Dongri on ${label}`}
              className="w-9 h-9 rounded-[6px] border border-[#7D7569] dark:border-gray-600 flex items-center justify-center text-lg text-[#2F2D29] dark:text-gray-200 crayon-btn-paper hover:-translate-y-0.5 hover:text-[#1C3D63] dark:hover:text-[#9BC0EB] transition-all duration-200"
            >
              <i className={iconClass}></i>
            </a>
          ))}

          <SectionLink
            sectionId="home"
            ariaLabel="Scroll to top"
            className="w-9 h-9 rounded-[6px] border border-[#244E7A] flex items-center justify-center text-xl text-white crayon-btn-blue hover:-translate-y-0.5 transition-all duration-200"
          >
            <i className="bx bx-up-arrow-alt"></i>
          </SectionLink>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
