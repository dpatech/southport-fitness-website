import Navbar from "@/components/Navbar";
import Membership from "@/components/Membership";
import Footer from "@/components/Footer";
import TrustBar from "@/components/TrustBar";

export default function MembershipPage() {
  return (
    <main className="min-h-screen pt-20">
      <Navbar />
      <div className="bg-primary py-20 text-center text-white">
        <h1 className="text-5xl lg:text-7xl font-extrabold mb-4 tracking-tighter">Membership</h1>
        <p className="text-xl text-white/70 max-w-2xl mx-auto">No gimmicks. No contracts. Just a great place to train.</p>
      </div>
      <TrustBar />
      <Membership />
      <Footer />
    </main>
  );
}