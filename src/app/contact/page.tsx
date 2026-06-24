import Navbar from "@/components/Navbar";
import LocationHours from "@/components/LocationHours";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <main className="min-h-screen pt-20">
      <Navbar />
      <div className="bg-primary py-20 text-center text-white">
        <h1 className="text-5xl lg:text-7xl font-extrabold mb-4 tracking-tighter">Contact</h1>
        <p className="text-xl text-white/70 max-w-2xl mx-auto">Have questions? We&apos;re here to help.</p>
      </div>
      <LocationHours />
      <Footer />
    </main>
  );
}