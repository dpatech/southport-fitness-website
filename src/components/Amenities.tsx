import { 
  Wind, 
  Zap, 
  Dumbbell, 
  Droplets, 
  Lock, 
  User, 
  ShowerHead, 
  HeartPulse, 
  Wifi, 
  Layers 
} from "lucide-react";

const amenityList = [
  { icon: <Wind size={24} />, label: "Air Conditioning" },
  { icon: <HeartPulse size={24} />, label: "Cardio Area" },
  { icon: <Layers size={24} />, label: "Changing Room" },
  { icon: <Droplets size={24} />, label: "Drinking Fountain" },
  { icon: <Dumbbell size={24} />, label: "Free Weight Area" },
  { icon: <Lock size={24} />, label: "Lockers" },
  { icon: <User size={24} />, label: "Personal Trainer" },
  { icon: <ShowerHead size={24} />, label: "Shower" },
  { icon: <Zap size={24} />, label: "Stretching Area" },
  { icon: <Wifi size={24} />, label: "Wi-Fi" },
];

export default function Amenities() {
  return (
    <section id="amenities" className="py-24 bg-background-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-[0.2em] mb-4 block">
            AMENITIES
          </span>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-text-primary mb-6">
            Everything You Need. Nothing You Don&apos;t.
          </h2>
          <p className="text-lg text-text-secondary">
            We&apos;ve equipped Southport Fitness with all the essentials for a complete, comfortable training experience.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8">
          {amenityList.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center group">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-primary mb-4 shadow-sm group-hover:bg-primary group-hover:text-accent transition-all duration-300">
                {item.icon}
              </div>
              <span className="font-medium text-text-secondary text-center text-sm group-hover:text-text-primary">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}