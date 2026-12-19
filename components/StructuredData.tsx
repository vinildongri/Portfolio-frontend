import { DEFAULT_DESCRIPTION, getSiteUrl } from "@/lib/seo";

const StructuredData = () => {
  const siteUrl = getSiteUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: "Vineel Dongri",
        alternateName: ["Vinil Dongri", "Dongri Vinil", "vinildongri"],
        url: siteUrl,
        image: `${siteUrl}/images/home-vinil-crayon2.jpg`,
        jobTitle: "Full Stack Web & Android Developer",
        description: DEFAULT_DESCRIPTION,
        award: "Top 10 Finalist, AMD Slingshot 2026 (Hyderabad)",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Hyderabad",
          addressRegion: "Telangana",
          addressCountry: "IN"
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "AVN Institute of Engineering & Technology",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Hyderabad",
            addressRegion: "Telangana",
            addressCountry: "IN"
          }
        },
        founder: {
          "@id": "https://www.yandu.in/#organization"
        },
        worksFor: {
          "@id": "https://www.yandu.in/#organization"
        },
        sameAs: [
          "https://github.com/vinildongri",
          "https://www.linkedin.com/in/vinil-dongri-4ab822353/",
          "https://x.com/vinildongri",
          "https://www.geeksforgeeks.org/profile/dongrivinil",
          "https://www.yandu.in/"
        ],
        knowsAbout: [
          "Full Stack Web Development",
          "Android Development",
          "React.js",
          "Next.js",
          "TypeScript",
          "Node.js",
          "Express.js",
          "MERN Stack",
          "Kotlin",
          "Jetpack Compose",
          "MongoDB",
          "PostgreSQL",
          "REST APIs",
          "Generative AI"
        ]
      },
      {
        "@type": "Organization",
        "@id": "https://www.yandu.in/#organization",
        name: "Yandu",
        url: "https://www.yandu.in/",
        logo: `${siteUrl}/images/yandu-logo.png`,
        founder: {
          "@id": `${siteUrl}/#person`
        },
        foundingDate: "2024",
        description:
          "Full-service freelance web, mobile app, API, UI/UX design, AI, and digital growth platform founded by Vineel Dongri in Hyderabad, Telangana.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Hyderabad",
          addressRegion: "Telangana",
          addressCountry: "IN"
        },
        areaServed: ["Hyderabad", "Telangana", "India", "Worldwide"]
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Vineel Dongri — Portfolio",
        alternateName: ["Vinil Dongri Portfolio", "vinildongri"],
        publisher: {
          "@id": `${siteUrl}/#person`
        },
        inLanguage: "en-IN"
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profilepage`,
        url: siteUrl,
        mainEntity: {
          "@id": `${siteUrl}/#person`
        }
      },
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/#projects-list`,
        name: "Featured Projects by Vineel Dongri",
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "NoteGen AI",
            url: "https://note-gen-frontend.vercel.app/",
            item: {
              "@type": "SoftwareApplication",
              name: "NoteGen AI",
              description:
                "Cross-platform AI document summarization and chat app (MERN + Kotlin/Jetpack Compose).",
              url: "https://note-gen-frontend.vercel.app/",
              applicationCategory: "ProductivityApplication",
              author: { "@id": `${siteUrl}/#person` }
            }
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "CodeVector",
            url: "https://codevector-product-frontend.vercel.app/",
            item: {
              "@type": "WebApplication",
              name: "CodeVector",
              description:
                "High-scale product management platform handling 200,000+ records with Redis caching and API rate limiting.",
              url: "https://codevector-product-frontend.vercel.app/",
              applicationCategory: "BusinessApplication",
              author: { "@id": `${siteUrl}/#person` }
            }
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Smart Attendance System",
            url: "https://smart-attendance-frontend-kappa.vercel.app/",
            item: {
              "@type": "WebApplication",
              name: "Smart Attendance System",
              description:
                "Automated facial-recognition attendance pipeline combining Node.js/MongoDB with a Dockerized Python/OpenCV microservice.",
              url: "https://smart-attendance-frontend-kappa.vercel.app/",
              applicationCategory: "EducationalApplication",
              author: { "@id": `${siteUrl}/#person` }
            }
          },
          {
            "@type": "ListItem",
            position: 4,
            name: "Yandu",
            url: "https://www.yandu.in/",
            item: {
              "@type": "WebSite",
              name: "Yandu",
              description:
                "Full-stack freelancing marketplace and digital agency connecting clients with web, mobile, and media talent.",
              url: "https://www.yandu.in/",
              publisher: { "@id": "https://www.yandu.in/#organization" }
            }
          }
        ]
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c")
      }}
    />
  );
};

export default StructuredData;
