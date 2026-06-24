import Navbar from "@/components/Navbar";
import PersonalTraining from "@/components/PersonalTraining";
import Footer from "@/components/Footer";

export default function PersonalTrainingPage() {
  return (
    <main className="min-h-screen pt-20">
      <Navbar />
      <div className="bg-primary py-20 text-center text-white">
        <h1 className="text-5xl lg:text-7xl font-extrabold mb-4 tracking-tighter">Personal Training</h1>
        <p className="text-xl text-white/70 max-w-2xl mx-auto">One-on-one and small group training tailored to your goals.</p>
      </div>
      <PersonalTraining />
      <Footer />
    </main>
  );
}