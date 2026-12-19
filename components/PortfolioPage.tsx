"use client";

import { useEffect } from "react";

import Header from "@/components/Header";
import Home from "@/components/Home";
import About from "@/components/About";
import Overview from "@/components/Overview";
import Skills from "@/components/Skills";
import Portfolio from "@/components/Portfolio";
import POS from "@/components/POS";
import Achievements from "@/components/Achievements";
import ExtraCurricularActivities from "@/components/ExtraCurricularActivities";
import Freelancing from "@/components/Freelancing";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { scrollToSection, type SectionId } from "@/lib/navigation";

interface PortfolioPageProps {
  initialSection?: SectionId;
}

const PortfolioPage = ({ initialSection = "home" }: PortfolioPageProps) => {
  useEffect(() => {
    if (initialSection === "home") return;

    const frameId = requestAnimationFrame(() => {
      scrollToSection(initialSection, { smooth: false, updateHistory: false });
    });

    return () => cancelAnimationFrame(frameId);
  }, [initialSection]);

  return (
    <div>
      <Header initialSection={initialSection} />
      <Home />
      <About />
      <Skills />
      <Portfolio />
      <POS />
      <Achievements />
      <ExtraCurricularActivities />
      <Freelancing />
      <Overview />
      <Contact />
      <Footer />
    </div>
  );
};

export default PortfolioPage;
