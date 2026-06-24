import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Footer from "@/components/Footer";
import Amenities from "@/components/Amenities";

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-20">
      <Navbar />
      <div className="bg-primary py-20 text-center text-white">
        <h1 className="text-5xl lg:text-7xl font-extrabold mb-4 tracking-tighter">About Us</h1>
        <p className="text-xl text-white/70 max-w-2xl mx-auto">Lakeview&apos;s gym for over a decade. Locally owned and employee-owned.</p>
      </div>
      <About />
      <Amenities />
      <Footer />
    </main>
  );
}