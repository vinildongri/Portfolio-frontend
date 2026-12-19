import type { SectionId } from "@/lib/navigation";

export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return `https://${vercelProd.replace(/\/+$/, "")}`;
  }

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/\/+$/, "")}`;
  }

  return "http://localhost:3000";
}

export const SITE_NAME = "Vineel Dongri — Portfolio";

export const DEFAULT_TITLE =
  "Vineel (Vinil Dongri) | Full Stack & Android Developer | Founder of Yandu";

export const DEFAULT_DESCRIPTION =
  "Vineel Dongri (Vinil Dongri) is a Full Stack Web and Android Developer based in Hyderabad, Telangana, and the founder of Yandu (yandu.in). He designs, builds, and ships end-to-end digital products—from fast web platforms and scalable backend APIs to native Android apps—turning ideas into production-ready software.";

export const SECTION_METADATA: Record<
  SectionId,
  { title: string; description: string }
> = {
  home: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION
  },
  about: {
    title: "About",
    description:
      "About Vineel Dongri (Vinil Dongri), a Full Stack Web & Android Developer based in Hyderabad, Telangana, studying at AVN Institute of Engineering & Technology and founder of Yandu."
  },
  overview: {
    title: "Overview",
    description: DEFAULT_DESCRIPTION
  },
  skills: {
    title: "Skills & Tech Stack",
    description:
      "Technical skills of Vineel Dongri (vinildongri): Next.js, React, TypeScript, Node.js, MERN, Kotlin, Jetpack Compose, MongoDB, PostgreSQL, and AWS."
  },
  projects: {
    title: "Featured Projects",
    description:
      "Featured projects by Vineel Dongri (Vinil Dongri): NoteGen AI, CodeVector, Smart Attendance System, and Yandu (yandu.in)."
  },
  responsibility: {
    title: "Positions of Responsibility",
    description:
      "Leadership roles of Vineel Dongri, including Team Lead for the Google Gen AI Exchange Hackathon and Mind Marathon at AVN Institute of Engineering & Technology."
  },
  achievements: {
    title: "Achievements & Hackathons",
    description:
      "Achievements and hackathon milestones of Vineel Dongri (vinildongri): Mind Marathon First Place, GeeksforGeeks Institute Rank 2, Google Gen AI Exchange Hackathon 2025, and AMD Slingshot Hackathon 2026."
  },
  activities: {
    title: "Extra Curricular Activities",
    description:
      "Sports and musical interests of Vineel Dongri alongside software engineering and Android development."
  },
  freelancing: {
    title: "Yandu — Freelance Web & App Development",
    description:
      "Work with Vineel Dongri, founder of Yandu (yandu.in) — a freelance web, Android, API, UI/UX, and AI development studio based in Hyderabad, Telangana."
  },
  contact: {
    title: "Contact",
    description:
      "Get in touch with Vineel Dongri (Vinil Dongri) in Hyderabad, Telangana for software engineering roles, web & Android freelance projects, or collaborations via Yandu."
  }
};
