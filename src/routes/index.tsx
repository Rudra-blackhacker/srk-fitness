import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/navbar";
import { Hero } from "@/components/site/hero";
import { WhyUs } from "@/components/site/why-us";
import { Programs } from "@/components/site/programs";
import { Journey } from "@/components/site/journey";
import { Transformations } from "@/components/site/transformations";
import { MemberExperience } from "@/components/site/member-experience";
import { Membership } from "@/components/site/membership";
import { Reviews } from "@/components/site/reviews";
import { Faq } from "@/components/site/faq";
import { Contact } from "@/components/site/contact";
import { FinalCta, Footer } from "@/components/site/closing";

const title = "SRK FITNESS | Premium Gym in Rajarhat, Kolkata";
const description =
  "Transform your body and your life at SRK FITNESS, Ashwini Nagar. Certified trainers, modern equipment, custom plans. Book your free trial in Rajarhat, Kolkata.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="overflow-x-clip">
      <Navbar />
      <main>

        <Hero />
        <WhyUs />
        <Programs />
        <Journey />
        <Transformations />
        <MemberExperience />
        <Membership />
        <Reviews />
        <Faq />
        <Contact />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
