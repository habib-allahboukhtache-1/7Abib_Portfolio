import { Hero } from "@/components/sections/hero";
import { SelectedWork } from "@/components/sections/selected-work";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { site } from "@content/site";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: "Artificial Intelligence Engineering Student",
    email: site.email,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "ENSIA",
    },
    address: {
      "@type": "PostalAddress",
      addressCountry: "DZ",
    },
    sameAs: [site.links.github, site.links.linkedin],
    knowsAbout: [
      "Artificial Intelligence",
      "Software Engineering",
      "React",
      "Next.js",
      "Python",
      "C++",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <SelectedWork />
      <About />
      <Contact />
    </>
  );
}
