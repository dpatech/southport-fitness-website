import Link from "next/link";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Membership", href: "/#membership" },
  { name: "Classes", href: "/#classes" },
  { name: "Personal Training", href: "/#personal-training" },
  { name: "About", href: "/#about" },
  { name: "Contact", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white pt-20 border-t-2 border-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Brand */}
          <div>
            <Link href="/" className="font-heading font-extrabold text-2xl tracking-tighter block mb-6">
              SOUTHPORT FITNESS
            </Link>
            <p className="text-white/50 leading-relaxed mb-6">
              Chicago&apos;s Honest Gym. Locally Owned. Employee-Owned. Always Open. Serving the Lakeview community for over a decade.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6 uppercase tracking-wider text-accent">Navigate</h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-white/70 hover:text-accent transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Hours & Location */}
          <div>
            <h4 className="font-bold text-lg mb-6 uppercase tracking-wider text-accent">Visit Us</h4>
            <div className="space-y-4 text-white/70">
              <p>3413 N Southport<br />Chicago, IL 60657</p>
              <p>Open 24 Hours, 7 Days</p>
              <div>
                <p className="text-white font-bold mb-1">Staffed Hours:</p>
                <p>Mon / Tue / Thu · 4pm – 8pm</p>
              </div>
            </div>
          </div>

          {/* Column 4: Get In Touch */}
          <div>
            <h4 className="font-bold text-lg mb-6 uppercase tracking-wider text-accent">Contact</h4>
            <div className="space-y-4 text-white/70">
              <p>📞 773-244-2000</p>
              <p>✉ info@southportfitness.com</p>
              <div className="pt-4">
                <p className="text-xs uppercase tracking-widest text-white/40 mb-2">Membership Inquiries:</p>
                <p className="text-sm">Include your name, date of interest, and cell number.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-sm">
          <p>© {new Date().getFullYear()} Southport Fitness. All rights reserved.</p>
          <p>3413 N Southport, Chicago, IL 60657</p>
        </div>
      </div>
    </footer>
  );
}