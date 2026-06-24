import Link from "next/link";

export default function CTABanner() {
  return (
    <section className="bg-primary py-24 relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 left-0 w-64 h-64 border-8 border-accent rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 border-8 border-accent rounded-full translate-x-1/3 translate-y-1/3"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-4xl lg:text-6xl font-extrabold text-white mb-6 tracking-tighter">
          Your First Workout Is On Us.
        </h2>
        <p className="text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
          Come in during staffed hours, introduce yourself, and train for free. No commitment required. Just show up.
        </p>
        
        <div className="flex flex-col items-center gap-6">
          <Link
            href="/#contact"
            className="bg-accent text-primary px-10 py-5 rounded-full font-extrabold text-xl hover:scale-105 transition-transform shadow-2xl"
          >
            Claim Your Free Workout →
          </Link>
          
          <div className="text-center">
            <p className="text-white/60 text-lg mb-2">Or call us at <span className="text-white font-bold">773-244-2000</span></p>
            <span className="text-accent font-bold text-xs uppercase tracking-[0.2em]">
              Staff available Mon, Tue & Thu · 4pm – 8pm
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}