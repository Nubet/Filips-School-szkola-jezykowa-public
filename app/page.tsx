import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { WhyParentsChooseSection } from "@/components/sections/WhyParentsChooseSection";
import { LondonTripSection } from "@/components/sections/LondonTripSection";
import { SuccessesSection } from "@/components/sections/SuccessesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { LocationMapSection } from "@/components/sections/LocationMapSection";
import { ContactCTASection } from "@/components/sections/ContactCTASection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="grow flex flex-col">
        <HeroSection />
        <SuccessesSection />
        <LondonTripSection />
        <WhyParentsChooseSection />
        <TestimonialsSection />
        <LocationMapSection />
        <ContactCTASection />
      </main>
      <Footer />
    </>
  );
}
