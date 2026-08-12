import { About } from "@/components/sections/About";
import { AdditionalProjects } from "@/components/sections/AdditionalProjects";
import { Approach } from "@/components/sections/Approach";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { FeaturedProject } from "@/components/sections/FeaturedProject";
import { Hero } from "@/components/sections/Hero";
import { Skills } from "@/components/sections/Skills";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { portfolio } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolio.person.fullName,
    jobTitle: "Mobile Application Developer — Flutter",
    email: `mailto:${portfolio.person.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Tripoli",
      addressCountry: "LB",
    },
    url: siteUrl,
    knowsAbout: [
      "Flutter",
      "Dart",
      "Riverpod",
      "Supabase",
      "RESTful API integration",
      "Cross-platform mobile development",
    ],
  };

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <FeaturedProject />
        <AdditionalProjects />
        <Experience />
        <Skills />
        <Approach />
        <Education />
        <Contact />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
