"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import CrayonUnderline from "@/components/CrayonUnderline";
import CrayonWindowBar from "@/components/CrayonWindowBar";
import RevealOnScroll from "@/components/RevealOnScroll";
import { useTheme } from "@/context/ThemeContext";

interface ContactFormData {
  fullName: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
}

const initialFormData: ContactFormData = {
  fullName: "",
  email: "",
  mobile: "",
  subject: "",
  message: ""
};

const labelClassName =
  "block mb-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#5E574D] dark:text-gray-400";

const inputClassName =
  "w-full p-3 rounded-[6px] border border-[#8E8475] dark:border-gray-600 bg-[#F4EEE0] dark:bg-[#232833] text-[#1E2022] dark:text-gray-100 placeholder:text-[#7B7367] dark:placeholder:text-gray-400 focus:outline-none focus:border-[#1C3D63] dark:focus:border-[#9BC0EB] focus:ring-2 focus:ring-[#1C3D63]/15 dark:focus:ring-[#9BC0EB]/15 transition-colors";

const Contact = () => {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [isLoading, setIsLoading] = useState(false);
  const { darkMode } = useTheme();

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
    if (!apiBaseUrl) {
      toast.error("Contact service is not configured. Please try again later.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`${apiBaseUrl}/send/mail`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: formData.fullName,
          email: formData.email,
          mobile: formData.mobile,
          subject: formData.subject,
          message: formData.message
        })
      });

      const data: { success?: boolean; message?: string } =
        await response.json();

      if (data.success) {
        toast.success(data.message || "Message sent successfully!");
        setFormData(initialFormData);
      } else {
        toast.error(data.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("Server error. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-20 px-6 md:px-16 paper-canvas-alt border-t border-[#DED6C6] dark:border-gray-800 font-editorialSans transition-colors"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 paper-grain"
      />

      <ToastContainer
        position="top-center"
        theme={darkMode ? "dark" : "light"}
        autoClose={3000}
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        <RevealOnScroll y={24}>
          <div className="text-center mb-12">
            <h2 className="font-serifDisplay text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1E2022] dark:text-[#F3EFE6]">
              Contact{" "}
              <span className="text-[#1C3D63] dark:text-[#9BC0EB]">Me!</span>
            </h2>
            <div className="mt-1.5 flex justify-center">
              <CrayonUnderline className="w-36 h-3" />
            </div>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1} y={24}>
          <form
            onSubmit={handleSubmit}
            toolname="contact_vineel_dongri"
            tooldescription="Send a freelance project, internship, full-time software engineering, or collaboration message directly to Vineel Dongri (Vinil Dongri), Full Stack Web & Android Developer and founder of Yandu in Hyderabad, Telangana."
            aria-label="Contact Vineel Dongri"
            className="crayon-card overflow-hidden"
          >
            <CrayonWindowBar className="px-4 py-2.5" />

            <div className="p-6 sm:p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label htmlFor="contact-fullName" className={labelClassName}>
                    Full Name
                  </label>
                  <input
                    id="contact-fullName"
                    type="text"
                    name="fullName"
                    autoComplete="name"
                    placeholder="Full Name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    className={inputClassName}
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className={labelClassName}>
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={inputClassName}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label htmlFor="contact-mobile" className={labelClassName}>
                    Mobile Number
                  </label>
                  <input
                    id="contact-mobile"
                    type="tel"
                    name="mobile"
                    autoComplete="tel"
                    placeholder="Mobile Number"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                    className={inputClassName}
                  />
                </div>

                <div>
                  <label htmlFor="contact-subject" className={labelClassName}>
                    Email Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    placeholder="Email Subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className={inputClassName}
                  />
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="contact-message" className={labelClassName}>
                  Your Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className={inputClassName}
                ></textarea>
              </div>

              <div className="flex justify-center">
                <button
                  type="submit"
                  disabled={isLoading}
                  aria-busy={isLoading}
                  className={`px-7 py-3 rounded-[6px] border border-[#244E7A] text-white text-lg font-semibold crayon-btn-blue transition-all duration-200 ${
                    isLoading
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:-translate-y-0.5"
                  }`}
                >
                  {isLoading ? "Sending..." : "Send Message"}
                </button>
              </div>
            </div>
          </form>
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default Contact;
