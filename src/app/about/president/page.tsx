import { Metadata } from "next";
import Box from "@mui/material/Box";
import { constructMetadata, generatePresidentSchema, generateBreadcrumbSchema } from "@/lib/seo";
import PresidentHero from "@/components/president/PresidentHero";
import PresidentEducation from "@/components/president/PresidentEducation";
import PresidentHumanRights from "@/components/president/PresidentHumanRights";
import PresidentHumanitarianWork from "@/components/president/PresidentHumanitarianWork";
import PresidentTimeline from "@/components/president/PresidentTimeline";
import PresidentVision from "@/components/president/PresidentVision";
import PresidentPhilosophy from "@/components/president/PresidentPhilosophy";
import { presidentProfile } from "@/config/president";

export const metadata: Metadata = constructMetadata({
  title: `${presidentProfile.name} – President Biography | Warsia Trust`,
  description:
    "Official biography of Mohammed Shafi H Mahabari, President of Warsia Educational & Social Development Trust and General Secretary of All India Human Rights (Vijayapura). A life dedicated to education, human rights, mass marriages, interfaith food relief, and humanitarian parity.",
  path: "/about/president",
  keywords: [
    "Mohammed Shafi H Mahabari",
    "President Mohammed Shafi Mahabari",
    "Mohammed Shafi H Mahabari biography",
    "Warsia Trust President",
    "General Secretary All India Human Rights Vijayapura",
    "B.Ed. pro-bono lectures Vijayapura",
    "Mass marriage programmes Bijapur",
    "Ramadan Diwali food kit distribution Vijayapura",
    "Masjid Imam Temple Pandit monthly support founder",
  ],
  ogImage: "/images/president/mohammed-shafi-mahabari.jpg",
});

export default function PresidentBiographyPage() {
  const presidentSchema = generatePresidentSchema();
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "About Us", path: "/about" },
    { name: "President Biography", path: "/about/president" },
  ]);

  return (
    <Box component="main" sx={{ bgcolor: "#FFFFFF", minHeight: "100vh" }}>
      {/* Structured SEO Schema (Person, ProfilePage, Breadcrumbs) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(presidentSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* 1. Cinematic Editorial Profile Hero */}
      <PresidentHero />

      {/* 2. Educational Background & Free B.Ed. Lectures */}
      <PresidentEducation />

      {/* 3. Leadership in Human Rights & Civic Public Struggle */}
      <PresidentHumanRights />

      {/* 4. Humanitarian Highlights (Mass Marriages, ~500 Food Kits, Vulnerable Care) */}
      <PresidentHumanitarianWork />

      {/* 5. Animated Chronological Timeline */}
      <PresidentTimeline />

      {/* 6. A Vision Rooted in Humanity (Parity for Imams & Pandits, Blood Network) */}
      <PresidentVision />

      {/* 7. Guiding Philosophy & Official Trust Slogan */}
      <PresidentPhilosophy />
    </Box>
  );
}

