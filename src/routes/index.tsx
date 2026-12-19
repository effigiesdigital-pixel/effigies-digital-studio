import { createFileRoute } from "@tanstack/react-router";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ContactSection } from "@/components/sections/ContactSection";
import { DomainRegistrationSection } from "@/components/sections/DomainRegistrationSection";
import { DomainSection } from "@/components/sections/DomainSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhySection } from "@/components/sections/WhySection";
import { WorkSection } from "@/components/sections/WorkSection";

const title = "Effigies Digital | Sites e landing pages para prestadores de serviço";
const description =
  "Sites, landing pages e identidade visual para prestadores de serviço que querem ser encontrados, passar confiança e receber contatos.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <WhySection />
        <ServicesSection />
        <ProcessSection />
        <PricingSection />
        <WorkSection />
        <DomainSection />
        <DomainRegistrationSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
