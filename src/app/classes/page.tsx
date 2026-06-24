import Navbar from "@/components/Navbar";
import Classes from "@/components/Classes";
import Footer from "@/components/Footer";

export default function ClassesPage() {
  return (
    <main className="min-h-screen pt-20">
      <Navbar />
      <div className="bg-primary py-20 text-center text-white">
        <h1 className="text-5xl lg:text-7xl font-extrabold mb-4 tracking-tighter">Classes</h1>
        <p className="text-xl text-white/70 max-w-2xl mx-auto">Group training for every level of experience.</p>
      </div>
      <Classes />
      <Footer />
    </main>
  );
}