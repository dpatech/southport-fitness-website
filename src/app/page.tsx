import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import About from "@/components/About";
import Membership from "@/components/Membership";
import Classes from "@/components/Classes";
import PersonalTraining from "@/components/PersonalTraining";
import Amenities from "@/components/Amenities";
import FAQ from "@/components/FAQ";
import LocationHours from "@/components/LocationHours";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <TrustBar />
      <About />
      <Membership />
      <Classes />
      <PersonalTraining />
      <Amenities />
      <FAQ />
      <LocationHours />
      <CTABanner />
      <Footer />
    </main>
  );
}