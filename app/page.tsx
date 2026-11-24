import { Hero } from "@/components/sections/Hero";
import { CoreValues } from "@/components/sections/CoreValues";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { CommunityGallery } from "@/components/sections/CommunityGallery";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { CTASection } from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <CoreValues />
      <ServicesOverview />
      <CommunityGallery />
      <FeaturedProjects />
      <WhyChooseUs />
      <CTASection />
    </>
  );
}
