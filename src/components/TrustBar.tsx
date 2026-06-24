import { ShieldCheck, CalendarX, Clock, MapPin } from "lucide-react";

const pillars = [
  {
    icon: <ShieldCheck className="text-accent" size={28} />,
    title: "No Hidden Fees",
    text: "What you see is what you pay — always.",
  },
  {
    icon: <CalendarX className="text-accent" size={28} />,
    title: "Easy Cancellation",
    text: "Cancel anytime. No paperwork. No hassle.",
  },
  {
    icon: <Clock className="text-accent" size={28} />,
    title: "Open 24/7",
    text: "Train on your schedule, any day of the week.",
  },
  {
    icon: <MapPin className="text-accent" size={28} />,
    title: "Locally Owned",
    text: "Employee-owned. Community-first. Always.",
  },
];

export default function TrustBar() {
  return (
    <section className="bg-primary py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center md:items-start text-center md:text-left gap-4">
              <div className="p-3 bg-white/10 rounded-xl">
                {item.icon}
              </div>
              <div>
                <h3 className="text-white font-bold text-lg mb-1">{item.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}